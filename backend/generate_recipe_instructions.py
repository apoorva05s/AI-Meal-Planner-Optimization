"""
Helper script to generate recipe instructions for all recipes
"""
RECIPE_INSTRUCTIONS = {
    "r1": "1. Season chicken breast with salt, pepper, and minced garlic. 2. Heat grill or pan to medium-high. 3. Grill chicken for 6-7 minutes per side until internal temperature reaches 165°F. 4. Let rest for 5 minutes, then slice. 5. In a large bowl, combine fresh spinach, sliced tomatoes, and olive oil. 6. Toss salad gently and top with grilled chicken slices. 7. Serve immediately.",
    "r2": "1. Cook rice according to package instructions and let cool. 2. Steam broccoli and carrots until tender-crisp (about 5 minutes). 3. Drain and rinse chickpeas. 4. Arrange rice in bowls, top with vegetables and chickpeas. 5. Drizzle with tahini dressing. 6. Serve at room temperature.",
    "r3": "1. Heat a large wok or skillet over high heat. 2. Add ground beef and cook until browned (5-6 minutes). 3. Add sliced bell peppers and onions, stir-fry for 3 minutes. 4. Add soy sauce and continue cooking for 2 minutes. 5. Serve over cooked rice. 6. Garnish with green onions if desired.",
    "r4": "1. Preheat oven to 400°F. 2. Season salmon with salt, pepper, and lemon juice. 3. Toss potatoes and broccoli with olive oil, salt, and pepper. 4. Roast vegetables for 20 minutes, then add salmon and cook for 12-15 minutes. 5. Serve with lemon wedges.",
    "r5": "1. Cook pasta according to package directions. 2. Heat olive oil in a large pan, add garlic and cook until fragrant. 3. Add tomatoes and cook until softened (5 minutes). 4. Add spinach and cook until wilted. 5. Toss with cooked pasta and parmesan. 6. Season with salt and pepper.",
    "r6": "1. Heat oil in a large pot, add onions and cook until soft. 2. Add garlic and curry spices, cook for 1 minute. 3. Add chicken and cook until browned. 4. Add tomatoes and coconut milk, simmer for 20 minutes. 5. Serve over cooked rice.",
    "r7": "1. Preheat oven to 375°F. 2. Cook quinoa according to package directions. 3. Mix quinoa with black beans, onions, and tomatoes. 4. Stuff bell peppers with mixture. 5. Top with cheese and bake for 30 minutes. 6. Serve hot.",
    "r8": "1. Heat oil in a large wok. 2. Scramble eggs and set aside. 3. Add carrots and peas, stir-fry for 2 minutes. 4. Add cooked rice and soy sauce. 5. Add scrambled eggs back in. 6. Toss everything together and serve.",
    "r9": "1. Rinse lentils and set aside. 2. Heat oil in a pot, add onions and carrots, cook until soft. 3. Add garlic and cook for 1 minute. 4. Add lentils, tomatoes, and 4 cups water. 5. Simmer for 30-40 minutes until lentils are tender. 6. Season with salt and pepper. 7. Serve hot.",
    "r10": "1. Season shrimp with lime juice and spices. 2. Cook shrimp in a pan for 2-3 minutes per side. 3. Warm tortillas. 4. Assemble tacos with shrimp, shredded cabbage, avocado, and lime. 5. Garnish with cilantro.",
    "r11": "1. Beat eggs in a bowl. 2. Heat butter in a non-stick pan. 3. Add bell peppers, onions, and spinach, cook for 2 minutes. 4. Pour eggs over vegetables. 5. Add cheese and cook until set. 6. Fold omelet in half and serve.",
    "r12": "1. Heat oil in a pot, add onions and cook until golden. 2. Add garlic and ginger, cook for 1 minute. 3. Add chickpeas, tomatoes, and coconut milk. 4. Simmer for 20 minutes. 5. Add spinach and cook for 5 minutes. 6. Serve over rice.",
    "r13": "1. Dice tomatoes, cucumber, and onions. 2. Mix vegetables with olives and feta cheese. 3. Drizzle with olive oil and lemon juice. 4. Season with salt, pepper, and oregano. 5. Toss gently and serve.",
    "r14": "1. Mix ground turkey with breadcrumbs and egg. 2. Form into meatballs. 3. Bake at 375°F for 20 minutes. 4. Simmer tomatoes and garlic for marinara sauce. 5. Cook pasta. 6. Serve meatballs with marinara over pasta.",
    "r15": "1. Press tofu to remove excess water, then cube. 2. Heat oil in a wok, add tofu and cook until golden. 3. Add vegetables and stir-fry for 5 minutes. 4. Add soy sauce and cook for 2 more minutes. 5. Serve over rice.",
    "r16": "1. Cook quinoa according to package directions and let cool. 2. Dice cucumber and tomatoes. 3. Arrange quinoa in bowls. 4. Top with vegetables, olives, and feta cheese. 5. Drizzle with olive oil. 6. Serve at room temperature.",
    "r17": "1. Press and cube tofu. 2. Heat oil in a pan, cook tofu until golden. 3. Add bell peppers and broccoli, stir-fry for 3 minutes. 4. Add coconut milk and green curry paste. 5. Simmer for 10 minutes. 6. Serve over rice with lime.",
    "r18": "1. Heat oil in a large pan, add onions and cook until soft. 2. Add mushrooms and cook until browned. 3. Add rice and stir to coat. 4. Gradually add warm broth, stirring constantly. 5. Cook for 20 minutes until creamy. 6. Stir in parmesan and serve.",
    "r19": "1. Roast sweet potatoes at 400°F for 30 minutes. 2. Heat black beans in a pan. 3. Warm corn. 4. Arrange sweet potatoes in bowls. 5. Top with beans, corn, and sliced avocado. 6. Drizzle with lime juice and serve.",
    "r20": "1. Preheat oven to 400°F. 2. Season cod with salt, pepper, and lemon. 3. Toss vegetables with olive oil. 4. Roast vegetables for 20 minutes. 5. Add cod and cook for 12-15 minutes. 6. Serve with lemon wedges."
}

def get_instruction(recipe_id: str) -> str:
    return RECIPE_INSTRUCTIONS.get(recipe_id, "Follow standard cooking methods for this recipe type.")

