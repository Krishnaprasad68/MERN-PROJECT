import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { mealDatabase, daysOfWeek, groceryItems } from "../data/meals";
import "./MealPlanner.css";

export default function MealPlanner() {
  const username = localStorage.getItem("loggedInUser");
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const [weekPlan, setWeekPlan] = useState({});
  const [groceryList, setGroceryList] = useState([]);

  if (!isLoggedIn) return <Navigate to="/login" />;

  useEffect(() => generatePlan(), []);
  useEffect(() => updateGroceries(), [weekPlan]);

  const getRandomMeal = (type) => {
    const meals = mealDatabase[type];
    return meals[Math.floor(Math.random() * meals.length)];
  };

  const generatePlan = () => {
    const plan = {};
    daysOfWeek.forEach(day => {
      plan[day] = {
        breakfast: getRandomMeal("breakfast"),
        lunch: getRandomMeal("lunch"),
        dinner: getRandomMeal("dinner")
      };
    });
    setWeekPlan(plan);
  };

  const changeMeal = (day, type) => {
    setWeekPlan(prev => ({
      ...prev,
      [day]: { ...prev[day], [type]: getRandomMeal(type) }
    }));
  };

  const updateGroceries = () => {
    setGroceryList(groceryItems.map(item => ({ name: item, checked: false })));
  };

  const toggleGroceryItem = (index) => {
    const list = [...groceryList];
    list[index].checked = !list[index].checked;
    setGroceryList(list);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  };

  return (
    <div className="meal-planner">
      <h1>Weekly Indian Meal Planner</h1>
      <h2>Welcome, {username}</h2>
      <button onClick={generatePlan}>Auto Generate Plan</button>
      <button onClick={handleLogout}>Logout</button>

      <div className="week-container">
        {daysOfWeek.map((day, idx) => (
          <div className="day-card" key={idx}>
            <h3>{day}</h3>
            <p><b>Breakfast:</b> {weekPlan[day]?.breakfast}</p>
            <p><b>Lunch:</b> {weekPlan[day]?.lunch}</p>
            <p><b>Dinner:</b> {weekPlan[day]?.dinner}</p>
            <button onClick={() => changeMeal(day, "breakfast")}>Change Breakfast</button>
            <button onClick={() => changeMeal(day, "lunch")}>Change Lunch</button>
            <button onClick={() => changeMeal(day, "dinner")}>Change Dinner</button>
          </div>
        ))}
      </div>

      <h2>Grocery List</h2>
      <ul>
        {groceryList.map((item, idx) => (
          <li key={idx} onClick={() => toggleGroceryItem(idx)}>
            <input type="checkbox" checked={item.checked} readOnly /> {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}