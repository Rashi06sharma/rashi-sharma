const form = document.getElementById('studentForm');
const list = document.getElementById('studentsList');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    id: Number(document.getElementById('id').value),
    name: document.getElementById('name').value,
    cgpa: document.getElementById('cgpa').value
  };

  await fetch('/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  form.reset();
  loadStudents();
});

async function loadStudents() {
  const res = await fetch('/students');
  const students = await res.json();
  list.innerHTML = students.map(s => `
    <div>
      <b>${s.name}</b> (${s.type}) - CGPA: ${s.cgpa}
    </div>
  `).join('');
}
