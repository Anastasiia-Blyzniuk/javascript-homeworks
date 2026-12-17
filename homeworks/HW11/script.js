const recipesContainer = document.getElementById('recipes-container');

fetch('https://dummyjson.com/recipes?limit=0')
    .then(response => response.json())
    .then(data => {
        const recipes = data.recipes;

        for (const recipe of recipes) {
            const recipeBlock = document.createElement('div');

            const recipeTitle = document.createElement('h2');
            recipeTitle.innerText = recipe.name;

            const recipeImage = document.createElement('img');
            recipeImage.src = recipe.image;
            recipeImage.alt = recipe.name;
            recipeImage.style.width = '250px';

            const ingredientsTitle = document.createElement('h3');
            ingredientsTitle.innerText = 'Ingredients:';

            const ingredientsList = document.createElement('ul');

            for (const ingredient of recipe.ingredients) {
                const ingredientItem = document.createElement('li');
                ingredientItem.innerText = ingredient;
                ingredientsList.appendChild(ingredientItem);
            }

            const instructionsTitle = document.createElement('h3');
            instructionsTitle.innerText = 'Instructions:';

            const instructionsList = document.createElement('ol');

            for (const instruction of recipe.instructions) {
                const instructionItem = document.createElement('li');
                instructionItem.innerText = instruction;
                instructionsList.appendChild(instructionItem);
            }

            const recipeInfo = document.createElement('p');
            recipeInfo.innerText = `
                Cuisine: ${recipe.cuisine}
                Difficulty: ${recipe.difficulty}
                Prep time: ${recipe.prepTimeMinutes} minutes
                Cook time: ${recipe.cookTimeMinutes} minutes
                Servings: ${recipe.servings}
                Calories: ${recipe.caloriesPerServing}
                Rating: ${recipe.rating}
            `;

            recipeBlock.appendChild(recipeTitle);
            recipeBlock.appendChild(recipeImage);
            recipeBlock.appendChild(recipeInfo);
            recipeBlock.appendChild(ingredientsTitle);
            recipeBlock.appendChild(ingredientsList);
            recipeBlock.appendChild(instructionsTitle);
            recipeBlock.appendChild(instructionsList);

            recipesContainer.appendChild(recipeBlock);
        }
    })
    .catch(error => {
        console.log('Error:', error);
    });
