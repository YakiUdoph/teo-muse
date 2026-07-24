export interface MentalModelCard {
  id: string;
  topic: string;
  category: 'Python' | 'SQL' | 'Cloud';
  title: string;
  analogyTitle: string;
  analogyText: string;
  asciiDiagram: string;
  keyTakeaway: string;
}

export interface HandsOnChallengeCard {
  id: string;
  title: string;
  objective: string;
  starterCode: string;
  boilerplateCopy: string;
  expectedOutput: string;
  hint: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CheckInQuizCard {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface DailyTechPlacard {
  dayNumber: number;
  mentalModel: MentalModelCard;
  challenge: HandsOnChallengeCard;
  quiz: CheckInQuizCard;
}

export const DAILY_TECH_LESSONS: DailyTechPlacard[] = [
  {
    dayNumber: 1,
    mentalModel: {
      id: 'mm-1',
      topic: 'Variables & Data Types',
      category: 'Python',
      title: 'Python Variables: Sticky Labels on Storage Boxes',
      analogyTitle: 'The Amazon Fulfillment Warehouse',
      analogyText:
        'Imagine a warehouse full of clear plastic boxes. You put things inside: numbers, text, or true/false toggles. A variable name is just a sticky label you slap on the box so you can find it instantly later!',
      asciiDiagram: `
  [ Sticky Label: user_age ]
             │
             ▼
      ┌─────────────┐
      │     25      │  <-- (Integer Value)
      └─────────────┘

  [ Sticky Label: user_name ]
             │
             ▼
      ┌─────────────┐
      │  "Alex"     │  <-- (String / Text Value)
      └─────────────┘
      `,
      keyTakeaway: 'Variables store values under a human-readable name. In Python, you write `name = "value"` to stick the label!'
    },
    challenge: {
      id: 'ch-1',
      title: 'Greeting Card Generator',
      objective: 'Create two variables for a user\'s name and favorite tech skill, then print a personalized welcome banner.',
      starterCode: `# Step 1: Define your variables
user_name = "DevNewbie"
tech_skill = "Python Automation"

# Step 2: Combine them into a welcome message
welcome_msg = f"Welcome {user_name}! Ready to master {tech_skill}?"

# Step 3: Print the message
print(welcome_msg)`,
      boilerplateCopy: `user_name = "DevNewbie"\ntech_skill = "Python Automation"\nprint(f"Welcome {user_name}! Ready to master {tech_skill}?")`,
      expectedOutput: 'Welcome DevNewbie! Ready to master Python Automation?',
      hint: 'In Python, f-strings `f"Hello {variable}"` automatically inject variable values into your text!'
    },
    quiz: {
      id: 'qz-1',
      title: 'Day 1 Check-in: Variables & Printing',
      questions: [
        {
          id: 1,
          question: 'What happens when you execute `user_age = 25` in Python?',
          options: [
            'It prints the number 25 to the screen.',
            'It creates a label named user_age and stores the integer 25.',
            'It compares if user_age is equal to 25.',
            'It creates a web server on port 25.'
          ],
          correctIndex: 1,
          explanation: 'Assigning a value with = creates or updates the variable label in memory!'
        },
        {
          id: 2,
          question: 'How do you surround text data (Strings) in Python?',
          options: [
            'With curly braces { text }',
            'With angle brackets < text >',
            'With double quotes "text" or single quotes \'text\'',
            'With hashtags # text'
          ],
          correctIndex: 2,
          explanation: 'Strings in Python must be enclosed in quotes like "hello" or \'world\'.'
        },
        {
          id: 3,
          question: 'What is the expected output of `print(3 + 5)`?',
          options: ['"3 + 5"', '8', '35', 'Error'],
          correctIndex: 1,
          explanation: 'Without quotes, Python calculates the mathematical sum 3 + 5 = 8!'
        }
      ]
    }
  },
  {
    dayNumber: 2,
    mentalModel: {
      id: 'mm-2',
      topic: 'SQL Databases & SELECT Queries',
      category: 'SQL',
      title: 'SQL SELECT: Asking a Digital Filing Cabinet for Specific Files',
      analogyTitle: 'The Restaurant Menu Filter',
      analogyText:
        'A database table is like a giant Excel spreadsheet or filing cabinet. Writing a `SELECT` query is like telling a waiter: "Bring me only the dishes (columns) that cost under $15 (WHERE filter) sorted by popularity (ORDER BY)".',
      asciiDiagram: `
  Query: SELECT name, price FROM menu WHERE price < 15;

      TABLE: menu
  ┌─────┬──────────────┬───────┐
  │ id  │ name         │ price │
  ├─────┼──────────────┼───────┤
  │ 101 │ Espresso     │ $4.00 │ <-- MATCH!
  │ 102 │ Lobster Tail │ $45.00│ (Skipped)
  │ 103 │ Avocado Toast│ $12.00│ <-- MATCH!
  └─────┴──────────────┴───────┘
      `,
      keyTakeaway: 'Use `SELECT columns FROM table WHERE condition;` to fetch exact data without touching unrelated rows.'
    },
    challenge: {
      id: 'ch-2',
      title: 'Filtering Active Users in SQL',
      objective: 'Write a SQL query to select user names and emails for users who have signed up recently.',
      starterCode: `-- Query to get active users from table 'users'
SELECT 
    name, 
    email 
FROM 
    users 
WHERE 
    is_active = true 
ORDER BY 
    created_at DESC;`,
      boilerplateCopy: `SELECT name, email FROM users WHERE is_active = true ORDER BY created_at DESC;`,
      expectedOutput: `+---------------+--------------------+
| name          | email              |
+---------------+--------------------+
| Sarah Jenkins | sarah@techdev.io   |
| Marcus Vance  | marcus@cloud.org   |
+---------------+--------------------+`,
      hint: 'The WHERE clause acts as a velvet rope guard, only letting matching rows through!'
    },
    quiz: {
      id: 'qz-2',
      title: 'Day 2 Check-in: SQL Fundamentals',
      questions: [
        {
          id: 1,
          question: 'Which SQL keyword is used to choose which columns to display?',
          options: ['CHOOSE', 'SELECT', 'FETCH', 'GET'],
          correctIndex: 1,
          explanation: '`SELECT` defines the list of columns you want returned.'
        },
        {
          id: 2,
          question: 'What does `WHERE price < 20` do in a SQL query?',
          options: [
            'Changes all prices to $20',
            'Deletes all items cheaper than $20',
            'Filters results to only show rows where price is under 20',
            'Counts the number of items'
          ],
          correctIndex: 2,
          explanation: '`WHERE` filters the rows based on your specified boolean condition.'
        },
        {
          id: 3,
          question: 'What character represents "ALL columns" in SQL?',
          options: ['#', '%', '*', '@'],
          correctIndex: 2,
          explanation: '`SELECT * FROM table;` selects every column in the table.'
        }
      ]
    }
  },
  {
    dayNumber: 3,
    mentalModel: {
      id: 'mm-3',
      topic: 'Cloud & Docker Containers',
      category: 'Cloud',
      title: 'Docker Containers: Shipping Containers for Software',
      analogyTitle: 'Intermodal Freight Containers',
      analogyText:
        'Before cargo containers, shipping goods was messy because every ship needed custom loading. Docker packages your code, dependencies, and OS settings into a standardized shipping container that runs identically on Mac, Windows, or Cloud servers!',
      asciiDiagram: `
       ┌───────────────────────────────┐
       │   Docker Container            │
       │  ┌─────────────────────────┐  │
       │  │ Python Code App         │  │
       │  ├─────────────────────────┤  │
       │  │ Dependencies (Pip/Node) │  │
       │  ├─────────────────────────┤  │
       │  │ Minimal Linux OS        │  │
       │  └─────────────────────────┘  │
       └───────────────────────────────┘
                      │
       Runs anywhere: AWS / Supabase / Local PC
      `,
      keyTakeaway: 'Docker eliminates "it worked on my machine" syndrome by shipping the entire environment with your app.'
    },
    challenge: {
      id: 'ch-3',
      title: 'Writing Your First Dockerfile',
      objective: 'Create a simple Dockerfile to package a Python script into a container.',
      starterCode: `# 1. Use an official lightweight Python image
FROM python:3.11-slim

# 2. Set the working directory inside container
WORKDIR /app

# 3. Copy files and install dependencies
COPY requirements.txt .
RUN pip install -r requirements.txt

# 4. Copy app code
COPY . .

# 5. Specify default run command
CMD ["python", "scripts/bot.py"]`,
      boilerplateCopy: `FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD ["python", "scripts/bot.py"]`,
      expectedOutput: 'Successfully built docker image command-agent:latest',
      hint: 'The `CMD` instruction tells Docker what command to run when the container turns on!'
    },
    quiz: {
      id: 'qz-3',
      title: 'Day 3 Check-in: Docker & Cloud Deployments',
      questions: [
        {
          id: 1,
          question: 'What major problem does Docker solve for software developers?',
          options: [
            'It makes your computer battery last 10x longer.',
            'It fixes "it worked on my machine" by packaging code with its exact environment.',
            'It automatically writes all code for you.',
            'It replaces the internet.'
          ],
          correctIndex: 1,
          explanation: 'Containers bundle code with all required dependencies so it runs identically everywhere.'
        },
        {
          id: 2,
          question: 'In a Dockerfile, what does the `FROM` instruction do?',
          options: [
            'Specifies the sender\'s email address',
            'Selects the base starting image (e.g. python:3.11)',
            'Downloads code from GitHub',
            'Deletes temporary files'
          ],
          correctIndex: 1,
          explanation: '`FROM` defines the base blueprint/OS image to build your container on.'
        },
        {
          id: 3,
          question: 'What is Supabase in cloud technology?',
          options: [
            'An open-source Firebase alternative providing PostgreSQL databases, auth, and storage',
            'A video editing software',
            'A keyboard shortcut in VS Code',
            'A hardware graphics card'
          ],
          correctIndex: 0,
          explanation: 'Supabase provides instant backend infrastructure with PostgreSQL databases and REST/Realtime APIs!'
        }
      ]
    }
  }
];
