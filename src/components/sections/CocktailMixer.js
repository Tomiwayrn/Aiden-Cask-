import React from 'react';
import { cocktails } from '../../data/cocktails';

const availableIngredients = Array.from(
  new Set(cocktails.flatMap((cocktail) => cocktail.requiredIngredients.map(({ name }) => name)))
);

export const getMatchingCocktails = (selectedIngredients) => {
  if (selectedIngredients.length === 0) {
    return cocktails;
  }

  const selected = new Set(selectedIngredients);
  return cocktails.filter((cocktail) =>
    cocktail.requiredIngredients.every(({ name }) => selected.has(name))
  );
};

function CocktailCard({ cocktail }) {
  return (
    <article className="cocktail-card">
      <img className="cocktail-card-image" src={cocktail.image} alt={cocktail.name} />
      <div className="cocktail-card-content">
        <h3>{cocktail.name}</h3>
        <ul className="cocktail-ingredients" aria-label={`${cocktail.name} ingredients`}>
          {cocktail.requiredIngredients.map(({ name, amount }) => (
            <li key={name}>
              <span>{name}</span>
              <span>{amount}</span>
            </li>
          ))}
          <li>
            <span>Garnish</span>
            <span>{cocktail.garnish}</span>
          </li>
        </ul>
        <details className="cocktail-method">
          <summary>How to make it</summary>
          <p>{cocktail.method}</p>
        </details>
      </div>
    </article>
  );
}

export default function CocktailMixer() {
  const [selectedIngredients, setSelectedIngredients] = React.useState([]);
  const matchingCocktails = getMatchingCocktails(selectedIngredients);

  const toggleIngredient = (ingredient) => {
    setSelectedIngredients((selected) =>
      selected.includes(ingredient)
        ? selected.filter((item) => item !== ingredient)
        : [...selected, ingredient]
    );
  };

  return (
    <section className="cocktail-explorer-section" aria-labelledby="mixer-title">
      <div className="cocktail-explorer-inner">
        <div className="section-heading">
          <h2 id="mixer-title">What’s on your bar?</h2>
          <p>Select what you have. We’ll show recipes you can make with all their listed ingredients.</p>
        </div>

        <fieldset className="ingredient-picker" id="mixer">
          <legend>Ingredients I have</legend>
          <div className="ingredient-options">
            {availableIngredients.map((ingredient) => {
              const isSelected = selectedIngredients.includes(ingredient);
              return (
                <button
                  key={ingredient}
                  type="button"
                  className={`ingredient-option${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => toggleIngredient(ingredient)}
                >
                  {ingredient}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="clear-ingredients"
            onClick={() => setSelectedIngredients([])}
            disabled={selectedIngredients.length === 0}
          >
            Clear selection
          </button>
        </fieldset>

        <div className="cocktail-results" id="cocktails">
          <div className="results-heading">
            <h2>{selectedIngredients.length ? 'Ready to mix' : 'The classics'}</h2>
            <p aria-live="polite">
              {selectedIngredients.length === 0
                ? `${matchingCocktails.length} cocktails to explore`
                : `${matchingCocktails.length} ${matchingCocktails.length === 1 ? 'cocktail' : 'cocktails'} match`}
            </p>
          </div>

          {matchingCocktails.length > 0 ? (
            <div className="cocktail-grid">
              {matchingCocktails.map((cocktail) => (
                <CocktailCard key={cocktail.id} cocktail={cocktail} />
              ))}
            </div>
          ) : (
            <div className="no-cocktail-results" role="status">
              <p>No recipes match all those ingredients yet.</p>
              <button type="button" className="text-button" onClick={() => setSelectedIngredients([])}>
                Show all cocktails
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
