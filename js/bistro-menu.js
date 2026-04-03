async function generateAIPrompt() {
    // 1. Collect Data from Form
    const proteins = Array.from(document.querySelectorAll('input[name="protein"]:checked')).map(el => el.value);
    const vegetables = Array.from(document.querySelectorAll('input[name="veg"]:checked')).map(el => el.value);
    const carbs = Array.from(document.querySelectorAll('input[name="carb"]:checked')).map(el => el.value);
    const level = document.getElementById('level').value;
    const style = document.getElementById('style').value; // e.g., Mediterranean
    const duration = document.getElementById('duration').value; // e.g., Day menu
    const avoid = document.getElementById('avoid').value;

    // 2. Construct the Prompt
    const prompt = `
        Act as a Michelin-star chef. Create a ${duration} in ${style} style.
        
        AVAILABLE INGREDIENTS:
        - Proteins: ${proteins.join(', ')}
        - Vegetables: ${vegetables.join(', ')}
        - Carbohydrates: ${carbs.join(', ')}
        
        CONSTRAINTS:
        - Cooking Level: ${level}
        - Strictly Avoid: ${avoid}
        - Use ONLY the provided ingredients plus standard pantry staples (oil, salt, spices).
        
        FORMATTING:
        Return the menu in a structured JSON format so I can parse it. 
        Example: {"title": "Dish Name", "description": "Elegant description", "instructions": "Short steps"}
    `;

    console.log("Generated Prompt for Gemini CLI/API:", prompt);
    return prompt;
}