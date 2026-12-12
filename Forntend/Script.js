const Draft = "School is a big part of teenagers' lives. Many people have opinions about school start times. Some schools start early and some start late. This essay will talk about start times. Teenagers are often tired in the morning. A study found that teens need a lot of sleep. Many teens do not get enough sleep. Also, some students ride the bus for a long time. Some people say later start times are bad because of sports and jobs. Sports practices might end late. Also parents have to go to work. These are things to think about. In conclusion, start times are important. Schools should think about them. There are good points on both sides.";

async function RunCoach() {
    try {
        const response = await fetch("/api/coach", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                draft: Draft,
                hintLevel: 1,
                assignment: ""
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Request failed");
        }

        // Print AI results in browser console
        console.log("Writing Coach Results:", result);

    } catch (error) {
        console.error("Error:", error.message);
    }
}

RunCoach();