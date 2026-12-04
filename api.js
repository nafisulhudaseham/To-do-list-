const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=6';

export async function fetchTasks() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to load tasks');
  }
  const data = await response.json();

  const customTitles = [
    'Buy a book',
    'Complete CSE-2340 assignment',
    'Practice JavaScript basics',
    'Review lecture notes',
    'Push code to GitHub',
    'Prepare for lab viva'
  ];

  return data.map((task, index) => ({
    ...task,
    title: customTitles[index] || task.title
  }));
}
