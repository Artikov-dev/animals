
        const STORAGE_KEY = 'animals_data';
        let animals = [];
        let listVisible = true;
        let editingId = null;

        // DOM Elements
        const animalNameInput = document.getElementById('animalName');
        const animalImageInput = document.getElementById('animalImage');
        const animalDescriptionInput = document.getElementById('animalDescription');
        const addBtn = document.getElementById('addBtn');
        const toggleBtn = document.getElementById('toggleBtn');
        const animalsList = document.getElementById('animalsList');
        const emptyState = document.getElementById('emptyState');

        // Initialize
        function init() {
            loadAnimals();
            renderAnimals();
            setupEventListeners();
        }

        function setupEventListeners() {
            addBtn.addEventListener('click', handleAddAnimal);
            toggleBtn.addEventListener('click', handleToggleList);
            animalNameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleAddAnimal();
            });
        }

        function loadAnimals() {
            const stored = localStorage.getItem(STORAGE_KEY);
            animals = stored ? JSON.parse(stored) : [];
        }

        function saveAnimals() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(animals));
        }

        function handleAddAnimal() {
            const name = animalNameInput.value.trim();
            const image = animalImageInput.value.trim();
            const description = animalDescriptionInput.value.trim();

            if (!name || !image || !description) {
                alert('Please fill in all fields!');
                return;
            }

            if (editingId !== null) {
                const animal = animals.find(a => a.id === editingId);
                if (animal) {
                    animal.name = name;
                    animal.image = image;
                    animal.description = description;
                }
                editingId = null;
                addBtn.textContent = 'Add Animal';
            } else {
                const newAnimal = {
                    id: Date.now(),
                    name,
                    image,
                    description
                };
                animals.push(newAnimal);
            }

            saveAnimals();
            clearInputs();
            renderAnimals();
        }

        function handleToggleList() {
            listVisible = !listVisible;
            animalsList.classList.toggle('hidden');
            emptyState.classList.toggle('hidden', listVisible || animals.length > 0);
            toggleBtn.textContent = listVisible ? 'Hide List' : 'Show List';
        }

        function handleEditAnimal(id) {
            const animal = animals.find(a => a.id === id);
            if (animal) {
                animalNameInput.value = animal.name;
                animalImageInput.value = animal.image;
                animalDescriptionInput.value = animal.description;
                editingId = id;
                addBtn.textContent = 'Update Animal';
                animalNameInput.focus();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }

        function handleDeleteAnimal(id) {
            if (confirm('Are you sure you want to delete this animal?')) {
                animals = animals.filter(a => a.id !== id);
                saveAnimals();
                renderAnimals();
            }
        }

        function clearInputs() {
            animalNameInput.value = '';
            animalImageInput.value = '';
            animalDescriptionInput.value = '';
            editingId = null;
            addBtn.textContent = 'Add Animal';
        }

        function renderAnimals() {
            animalsList.innerHTML = '';

            if (animals.length === 0) {
                emptyState.classList.remove('hidden');
                animalsList.classList.add('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            animalsList.classList.remove('hidden');

            animals.forEach(animal => {
                const card = document.createElement('div');
                card.className = `animal-card ${editingId === animal.id ? 'edit-mode' : ''}`;
                card.innerHTML = `
                    <img src="${animal.image}" alt="${animal.name}" class="animal-image" onerror="this.src='/placeholder.svg?height=200&width=300'">
                    <div class="animal-name">${animal.name}</div>
                    <div class="animal-description">${animal.description}</div>
                    <div class="card-actions">
                        <button class="btn-success" onclick="handleEditAnimal(${animal.id})">Edit</button>
                        <button class="btn-danger" onclick="handleDeleteAnimal(${animal.id})">Delete</button>
                    </div>
                `;
                animalsList.appendChild(card);
            });
        }

        // Initialize on load
        init();
 