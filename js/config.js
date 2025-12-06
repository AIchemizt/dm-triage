/**
 * Configuration file for DM Triage
 * Contains all keyword mappings and settings
 */

const CONFIG = {
    // Minimum message length to consider (filters spam)
    MIN_MESSAGE_LENGTH: 10,
    
    // Score thresholds
    HIGH_SCORE_THRESHOLD: 70,
    
    // Quick reply templates
    QUICK_REPLIES: [
        { 
            label: "Thanks", 
            text: "Thanks for reaching out! I'm reviewing applications and will get back to you soon." 
        },
        { 
            label: "Portfolio?", 
            text: "Thanks for your interest! Could you share your portfolio or GitHub profile?" 
        },
        { 
            label: "Not now", 
            text: "Thank you for reaching out. We don't have a matching role at the moment, but I'll keep your profile for future opportunities." 
        }
    ]
};

// Keywords for role detection
const ROLE_KEYWORDS = {
    intern: [
        'intern', 'internship', 'student', 'college', 
        'university', 'fresher', 'graduate', 'final year', 'undergrad'
    ],
    fulltime: [
        'full time', 'full-time', 'ft', 'permanent', 
        'looking for job', 'seeking position', 'open to work'
    ],
    freelance: [
        'freelance', 'contract', 'contractor', 'part time', 
        'part-time', 'consulting', 'consultant'
    ]
};

// Keywords for skill detection
const SKILL_KEYWORDS = {
    'LLM / GenAI': [
        'llm', 'gpt', 'openai', 'langchain', 'rag', 'prompt', 
        'transformer', 'chatgpt', 'claude', 'gemini', 'fine-tune', 
        'fine tune', 'embedding', 'vector', 'huggingface', 'llama', 
        'mistral', 'generative ai', 'gen ai', 'genai', 'nlp', 'natural language'
    ],
    'Backend': [
        'backend', 'back-end', 'node', 'nodejs', 'express', 
        'fastapi', 'django', 'flask', 'java', 'spring', 'postgres', 
        'postgresql', 'mysql', 'mongodb', 'rest api', 'graphql', 
        'python', 'golang', 'go lang', 'ruby', 'rails', '.net', 'c#'
    ],
    'Distributed': [
        'kafka', 'redis', 'kubernetes', 'k8s', 'grpc', 
        'microservices', 'distributed', 'scalability', 
        'load balancing', 'message queue', 'rabbitmq', 
        'elasticsearch', 'cassandra'
    ],
    'DevOps': [
        'docker', 'aws', 'gcp', 'azure', 'terraform', 
        'ci/cd', 'cicd', 'jenkins', 'github actions', 
        'deployment', 'infrastructure', 'devops', 'sre', 
        'linux', 'nginx'
    ],
    'Frontend': [
        'react', 'vue', 'angular', 'frontend', 'front-end', 
        'javascript', 'typescript', 'nextjs', 'next.js', 
        'tailwind', 'css', 'html', 'ui', 'ux'
    ],
    'Mobile': [
        'react native', 'flutter', 'ios', 'android', 
        'swift', 'kotlin', 'mobile app', 'app development'
    ],
    'Data': [
        'data science', 'machine learning', 'ml', 'pandas', 
        'numpy', 'tensorflow', 'pytorch', 'data analysis', 
        'analytics', 'sql', 'etl', 'data engineer'
    ]
};

// Keywords for signal detection
const SIGNAL_KEYWORDS = {
    github: ['github.com', 'github:', 'my github', 'check my github'],
    portfolio: ['portfolio', 'my website', 'personal site', 'mysite', '.me', 'netlify', 'vercel.app'],
    resume: ['resume', 'cv', 'drive.google', 'docs.google', 'linkedin.com/in', 'linkedin:'],
    experience: ['years of experience', 'yoe', 'worked at', 'currently at', 'previously at', 'experience in', 'senior', 'lead', 'principal', 'manager'],
    startup: ['startup', 'start-up', 'founded', 'co-founder', 'cofounder', 'entrepreneur', 'my company', 'built a'],
    research: ['research', 'paper', 'publication', 'phd', 'thesis', 'arxiv', 'ieee', 'acm']
};