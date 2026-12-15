#!/usr/bin/env bash
# PostToolUse hook: after Claude writes a .java file in this project,
# compile main and test sources with Maven. Other files are ignored.
# Exit 2 sends the compiler errors back to Claude.
set -uo pipefail

project_dir="${CLAUDE_PROJECT_DIR:-$(pwd)}"
file_path="$(jq -r '.tool_input.file_path // .tool_response.filePath // empty')"

case "$file_path" in
  *.java) ;;
  *) exit 0 ;;
esac
case "$file_path" in
  "$project_dir"/*) ;;
  *) exit 0 ;;
esac

if ! command -v mvn >/dev/null 2>&1; then
  echo "Java compile check skipped: mvn not found on PATH" >&2
  exit 0
fi

if output="$(cd "$project_dir" && mvn -q -B test-compile 2>&1)"; then
  jq -n --arg f "${file_path#"$project_dir"/}" '{
    hookSpecificOutput: {
      hookEventName: "PostToolUse",
      additionalContext: ("Java compile check (mvn test-compile) passed after editing " + $f)
    }
  }'
  exit 0
fi

{
  echo "Java compile check (mvn test-compile) failed after editing ${file_path#"$project_dir"/}:"
  errors="$(printf '%s\n' "$output" | grep -E '\[ERROR\]|error:' | head -40)"
  if [ -n "$errors" ]; then
    printf '%s\n' "$errors"
  else
    printf '%s\n' "$output" | tail -20
  fi
} >&2
exit 2
