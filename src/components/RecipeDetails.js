import React from 'react';

const RecipeDetails = ({ ingredients }) => {
  return ingredients.map((ingredient, i) => {
    return (
      <ul key={`${ingredient.text}-${i}`}>
        <li className="capitalize text-blue-500 text-center">{ingredient.text}</li>
        <li className="capitalize text-yellow-600 text-center">Weight - {Math.round(ingredient.weight)} g</li>
      </ul>
    );
  });
};

export default RecipeDetails;
