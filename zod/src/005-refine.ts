import { z } from "zod"

const devSchema = z.object({
    name: z.string().min(5),
    email: z.email(),
    primaryProgramLanguage: z.string().min(2),
    level: z.enum(['junior', 'pleno', 'senior']),
    experienceYears: z.number().min(1).max(30),
    technologies: z.array(z.string()).min(1)
}).refine(dev => {
    if(dev.level === 'senior'){
        return dev.experienceYears >= 5 && dev.technologies.length >= 2
    }

    return true
}, {error: "Não pode ser senior"})

const seniorNotPassed = {
    name: "John Doe",
    email: "john.doe@example.com",
    primaryProgramLanguage: "JavaScript",
    level: "senior",
    experienceYears: 3,
    technologies: ["React"]
}

const { error } = devSchema.safeParse(seniorNotPassed)
console.log("Senior not passed: " + `\b`, error?.issues)

const seniorPassed = {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    primaryProgramLanguage: "TypeScript",
    level: "senior",
    experienceYears: 6,
    technologies: ["TypeScript", "Node.js"]
}

const { error: error2 } = devSchema.safeParse(seniorPassed)
console.log(`\b` + "Senior passed: ", error2?.issues)

const junior = {
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    primaryProgramLanguage: "Python",
    level: "junior",
    experienceYears: 1,
    technologies: ["Django"]
}

const { error: error3 } = devSchema.safeParse(junior)
console.log(`\b` + "Junior: ", error3?.issues)