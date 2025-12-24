import { RocketLaunch, CheckCircleSolid, ChatBubble } from "@medusajs/icons"
import { Container, Text, Heading } from "@medusajs/ui"

const Benefits = () => {
    const benefits = [
        {
            icon: <CheckCircleSolid className="w-6 h-6 text-primary" />,
            title: "100% Genuine",
            description: "Directly sourced from certified manufacturers and distributors.",
        },
        {
            icon: <RocketLaunch className="w-6 h-6 text-primary" />,
            title: "Express Delivery",
            description: "Fast, temperature-controlled delivery for sensitive medicines.",
        },
        {
            icon: <ChatBubble className="w-6 h-6 text-primary" />,
            title: "Expert Assistance",
            description: "Consult with our certified pharmacists for your healthcare needs.",
        },
    ]

    return (
        <div className="bg-muted/30 dark:bg-muted/10 py-16 border-y border-border/50 transition-colors">
            <Container className="flex flex-col gap-y-12">
                <div className="flex flex-col items-center text-center gap-2">
                    <Heading level="h2" className="text-2xl small:text-3xl font-black text-foreground">
                        Why Choose Suprameds?
                    </Heading>
                    <Text className="text-muted-foreground dark:text-foreground/60 max-w-xl">
                        We prioritize your health with rigorous quality checks and expert pharmaceutical care.
                    </Text>
                </div>
                
                <div className="flex flex-col gap-y-8 small:flex-row small:gap-x-8 justify-between">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex flex-col gap-y-4 items-center text-center p-6 bg-card border border-border/60 dark:border-white/5 rounded-large shadow-sm hover:shadow-md transition-all duration-300 flex-1">
                            <div className="p-4 bg-primary/10 rounded-full w-fit">
                                {benefit.icon}
                            </div>
                            <div className="flex flex-col gap-1">
                                <Text className="text-lg font-black text-foreground">
                                    {benefit.title}
                                </Text>
                                <Text className="text-muted-foreground dark:text-foreground/50 text-small-regular min-h-[40px]">
                                    {benefit.description}
                                </Text>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Benefits
