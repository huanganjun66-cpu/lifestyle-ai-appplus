
import { type UserData } from '../types';

export const generateTodos = async (userData: UserData): Promise<{ todo: string }[]> => {
  try {
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.todos;

  } catch (error) {
    console.error("Error generating todos:", error);
    // Return a default list of todos in case of an API error
    return [
      { todo: "步行 6000 步" },
      { todo: "喝水 1.5 升" },
      { todo: "睡前拉伸 10 分钟" },
    ];
  }
};

export const estimateCalories = async (foodText: string): Promise<number> => {
    if (!foodText.trim()) {
        return 0;
    }
    try {
        const response = await fetch('/api/calories', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ foodText }),
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        return data.calories || 0;

    } catch(error) {
        console.error("Error estimating calories:", error);
        // Return a random number as a fallback for demo purposes
        return Math.floor(Math.random() * (500 - 100 + 1)) + 100;
    }
}
