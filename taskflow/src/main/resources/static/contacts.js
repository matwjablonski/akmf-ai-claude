// Dane przykładowe – widok nie korzysta jeszcze z backendu.
const contacts = [
  { id: 1, name: 'Anna Kowalska', role: 'Product Owner', email: 'anna.kowalska@example.com', phone: '+48 600 100 200' },
  { id: 2, name: 'Piotr Nowak', role: 'Programista backend', email: 'piotr.nowak@example.com', phone: '+48 600 100 201' },
  { id: 3, name: 'Marta Wiśniewska', role: 'Programistka frontend', email: 'marta.wisniewska@example.com', phone: '+48 600 100 202' },
  { id: 4, name: 'Tomasz Zieliński', role: 'Tester QA', email: 'tomasz.zielinski@example.com', phone: '+48 600 100 203' },
  { id: 5, name: 'Ewa Lewandowska', role: 'Scrum Master', email: 'ewa.lewandowska@example.com', phone: '+48 600 100 204' },
];

const search = document.querySelector('#contact-search');
const list = document.querySelector('#contact-list');
const message = document.querySelector('#contacts-message');

function initials(name) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
}

function link(href, text) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.textContent = text;
  return anchor;
}

function render(items) {
  list.replaceChildren();
  message.textContent = items.length === 0 ? 'Brak kontaktów pasujących do wyszukiwania.' : '';

  for (const contact of items) {
    const item = document.createElement('li');
    item.className = 'contact';

    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = initials(contact.name);

    const body = document.createElement('div');
    const name = document.createElement('h3');
    name.textContent = contact.name;
    const role = document.createElement('p');
    role.className = 'contact-role';
    role.textContent = contact.role;
    const details = document.createElement('p');
    details.className = 'contact-details';
    details.append(
      link(`mailto:${contact.email}`, contact.email),
      ' · ',
      link(`tel:${contact.phone.replace(/\s/g, '')}`, contact.phone),
    );
    body.append(name, role, details);

    item.append(avatar, body);
    list.append(item);
  }
}

function applyFilter() {
  const query = search.value.trim().toLowerCase();
  render(contacts.filter((contact) =>
    [contact.name, contact.role, contact.email].some((value) => value.toLowerCase().includes(query))));
}

search.addEventListener('input', applyFilter);
applyFilter();
