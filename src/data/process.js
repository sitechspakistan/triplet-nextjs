// Process page copy. The seven steps come from the original Process page.

const img = (name, alt) => ({ src: `/images/process/${name}.png`, alt });

const processPage = {
  seo: {
    title: "Our Video Production Process | Creative Triplet",
    description:
      "Sit back and watch your animated video come to life. Our simple, seven-step process takes you from first idea to final frame in 4 to 6 weeks, with your sign-off at every stage.",
  },
  hero: {
    tags: ["7 steps", "4 to 6 weeks", "Your sign-off at every stage"],
    title: "Sit back and watch your video",
    accent: "come to life.",
    lead: "Making awesome videos doesn't have to be complicated. Our simple, step-by-step process turns your ideas into reality, and keeps you in control from the first call to the final frame.",
  },
  steps: [
    {
      id: "vision",
      short: "Share your vision",
      title: "Share your vision",
      tone: "teal",
      you: "Tell us your goals and audience",
      text: [
        "We start by getting to know you and your goals. Tell us about your ideas, what you want to achieve with the video and who you want to reach. We'll listen carefully and ask questions to make sure we're on the same page.",
        "Never worked with a video studio before? Don't worry. We'll explain everything in plain language, keep you involved throughout, and you'll have the final say on every decision.",
      ],
      image: img("01-vision", "Illustration of a Creative Triplet producer on a video call with a client"),
    },
    {
      id: "script",
      short: "Concept and script",
      title: "Bring your ideas to life",
      tone: "coral",
      you: "Review and approve the script",
      text: [
        "Once we understand your vision, our creative team brainstorms ideas and develops a concept that captures the essence of your message. Then we craft a script that's clear, concise and tailored to your audience.",
        "We share our thinking and refine the script with you until it perfectly reflects your goals. A great script is the foundation of a great video, so we make sure yours is spot-on.",
      ],
      image: img("02-script", "Creative Triplet illustration for the concept and script step"),
    },
    {
      id: "storyboard",
      short: "Storyboard and style",
      title: "Set the scene",
      tone: "orange",
      you: "Approve the storyboard and style frames",
      text: [
        "With your script approved, our artists create a detailed storyboard, like a comic-book version of your video, that maps out every key scene and action.",
        "Next come style frames: polished snapshots that show the colour palette, characters and overall look, so you can make sure it fits your brand before anything moves.",
      ],
      image: img("03-storyboard", "Creative Triplet illustration for the storyboard and style step"),
    },
    {
      id: "visuals",
      short: "Illustration",
      title: "Craft the visuals",
      tone: "teal",
      you: "Give feedback on designs",
      text: [
        "With the storyboard as our guide, our illustrators create the artwork for your video, bringing characters, scenes and ideas to life with eye-catching colour and a touch of personality.",
        "Every detail, from character design to background elements, is chosen to support your message. We share sketches and designs as we go, so the visuals always match your vision.",
      ],
      image: img("04-visuals", "Creative Triplet illustration for the illustration step"),
    },
    {
      id: "voice",
      short: "Voiceover",
      title: "Find the perfect voice",
      tone: "coral",
      you: "Pick your voice from samples",
      text: [
        "A friendly voice can really bring your video to life. Our voice-over artists cover a wide range of accents and languages, and we'll help you find the one that suits your brand and connects with your audience.",
        "Warm and friendly, professional and authoritative, or something in between: you'll hear samples first, so you can make the perfect choice.",
      ],
      languages: [
        { label: "US English", flag: "united-states-of-america" },
        { label: "UK English", flag: "united-kingdom" },
        { label: "Canadian", flag: "canada" },
        { label: "Australian", flag: "australia" },
        { label: "New Zealand", flag: "new-zealand" },
        { label: "French", flag: "france" },
        { label: "German", flag: "germany" },
        { label: "Spanish", flag: "spain" },
        { label: "Chinese", flag: "china" },
      ],
      image: img("05-voice", "Illustration of a voice-over artist recording in several languages"),
    },
    {
      id: "animation",
      short: "Animation",
      title: "Bring your story to life with animation",
      tone: "orange",
      you: "Watch progress cuts and comment",
      text: [
        "Our animators take the reins, turning your illustrations and voiceover into a dynamic, captivating video. They add movement, personality and a touch of magic to every scene.",
        "We keep you in the loop with progress videos, so you can see your story taking shape and give feedback along the way.",
      ],
      image: img("06-animation", "Creative Triplet illustration for the animation step"),
    },
    {
      id: "final",
      short: "Final touches",
      title: "Final touches and your stamp of approval",
      tone: "teal",
      you: "Sign off on the final video",
      text: [
        "Once the animation is complete, we polish every detail so the sound, visuals and pacing are just right. Then we share the final draft for your review.",
        "We'll make any final tweaks until you're 100% happy. It's your video, and we want it to be something you're proud to share with the world.",
      ],
      image: img("07-final", "Creative Triplet illustration for the final touches step"),
    },
  ],
  promises: [
    { value: "4–6", unit: "weeks", label: "from kickoff to final video" },
    { value: "7", unit: "check-ins", label: "you approve every stage" },
    { value: "100%", unit: "in-house", label: "no freelancers, no hand-offs" },
  ],
  faq: {
    title: "Process",
    accent: "questions, answered.",
    items: [
      {
        q: "How long does the whole process take?",
        a: "Most videos take 4 to 6 weeks from kickoff to final delivery, depending on length and complexity. If you have a launch date, tell us upfront and we'll plan the schedule around it.",
      },
      {
        q: "How involved do I need to be?",
        a: "As much or as little as you like. We ask for your feedback and approval at each stage, from the script to the final cut, so there are no surprises at the end.",
      },
      {
        q: "What do you need from us to get started?",
        a: "A short brief is enough: what you're explaining, who it's for and what you want viewers to do next. Brand guidelines, product screenshots or existing decks help too, but they're optional.",
      },
      {
        q: "Can we make changes once animation has started?",
        a: "Yes. We share progress cuts during animation so you can comment early. Because you approve the script, storyboard and style first, late changes are usually small.",
      },
      {
        q: "Do you provide the voiceover and music?",
        a: "Yes. We'll send voice samples in the accent and language you need, and handle music and sound design as part of the final polish.",
      },
    ],
  },
  contact: {
    title: "Let's start",
    accent: "step one.",
    text: "Tell us about your idea and who it's for. We'll come back with a plan and a quote, or book a free creative session to talk it through.",
    brief: "What would you like your video to do?",
  },
};

export default processPage;
