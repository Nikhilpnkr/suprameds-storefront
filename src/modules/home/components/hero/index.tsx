import { Button, Heading, Text, clx } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Search, Upload, ShieldCheck, Zap, UserCheck } from "lucide-react"
import Image from "next/image"

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-white to-accent/20 dark:from-background dark:to-accent/5 transition-colors">
      <div className="content-container flex flex-col medium:flex-row items-center justify-between min-h-[600px] py-12 gap-12">
        
        {/* Left Side: Content & Search */}
        <div className="flex flex-col flex-1 gap-y-10 z-10 text-left max-w-2xl animate-fade-in-right">
          <div className="flex flex-col gap-y-4">
             <div className="flex items-center gap-x-2 px-3 py-1 bg-primary/10 rounded-full w-fit">
               <ShieldCheck size={14} className="text-primary" />
               <Text className="text-[11px] font-bold text-primary uppercase tracking-widest">ISO Certified Pharmacy</Text>
             </div>
             <Heading
                level="h1"
                className="text-5xl small:text-6xl font-black text-foreground leading-[1.1] tracking-tight"
             >
                Supreme Care, <br />
                <span className="text-primary">Direct to Your Door.</span>
             </Heading>
             <Text className="text-lg small:text-xl text-muted-foreground dark:text-foreground/70 leading-relaxed transition-colors">
                Experience the gold standard of online pharmacy. Genuine medicines verified by experts and delivered in 24 hours.
             </Text>
          </div>

          <div className="flex flex-col gap-y-6">
            {/* Glossy Search Hub */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-30 blur-lg group-focus-within:opacity-50 transition-opacity" />
              <div className="relative flex items-center w-full bg-white/80 dark:bg-card/40 backdrop-blur-xl shadow-2xl rounded-2xl border border-white dark:border-white/10 focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden">
                <Search className="absolute left-6 text-primary" size={24} />
                <input 
                  type="text" 
                  placeholder="What can we help you find today?"
                  className="w-full h-20 pl-16 pr-6 bg-transparent text-foreground focus:outline-none text-lg placeholder:text-muted-foreground/60 dark:placeholder:text-foreground/40"
                />
                <button className="bg-primary text-primary-foreground px-12 h-20 font-black hover:bg-primary-hover transition-all flex items-center gap-2 group/btn shrink-0">
                  <span className="hidden small:block">FIND IT</span>
                  <Zap size={18} className="group-hover/btn:scale-125 transition-transform" />
                </button>
              </div>
            </div>

            {/* Trending Chips */}
            <div className="flex flex-wrap items-center gap-2 animate-fade-in-top [animation-delay:400ms]">
               <Text className="text-small-semi text-muted-foreground dark:text-foreground/50 uppercase tracking-widest mr-2">Trending:</Text>
               {["Dolo 650", "Face Mask", "Horlicks", "Oxi-Meter", "Skin Care"].map((item) => (
                 <button key={item} className="px-4 py-1.5 rounded-full bg-white dark:bg-card border border-border/50 dark:border-white/5 text-xsmall-regular text-foreground hover:border-primary hover:text-primary dark:hover:text-primary transition-all shadow-sm">
                   {item}
                 </button>
               ))}
            </div>
          </div>

          {/* Quick Stats Overlay (Floating) */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/50 dark:border-white/10">
             <div className="flex flex-col">
               <Text className="text-2xl font-black text-foreground">1M+</Text>
               <Text className="text-[10px] text-muted-foreground dark:text-foreground/40 uppercase font-bold">Trusted Users</Text>
             </div>
             <div className="flex flex-col">
               <Text className="text-2xl font-black text-foreground">50K+</Text>
               <Text className="text-[10px] text-muted-foreground dark:text-foreground/40 uppercase font-bold">Medicines</Text>
             </div>
             <div className="flex flex-col">
               <Text className="text-2xl font-black text-foreground">24h</Text>
               <Text className="text-[10px] text-muted-foreground dark:text-foreground/40 uppercase font-bold">Fastest Delivery</Text>
             </div>
          </div>
        </div>

        {/* Right Side: 3D Asset & Prescription Shortcut */}
        <div className="relative flex-1 w-full max-w-[600px] aspect-square animate-fade-in-top">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[100px]" />
           <Image 
              src="/pharma_hero_expert.png"
              alt="Supreme Pharma Care"
              fill
              className="object-contain drop-shadow-3xl z-10"
              priority
           />
           
           {/* Prescription Card Floater */}
           <div className="absolute bottom-4 right-0 small:-right-12 z-20 bg-white dark:bg-card shadow-2xl rounded-2xl p-4 small:p-6 border border-border dark:border-white/10 animate-bounce-subtle">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 small:w-12 small:h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                  <Upload size={20} strokeWidth={3} className="small:hidden" />
                  <Upload size={24} strokeWidth={3} className="hidden small:block" />
                </div>
                <div className="flex flex-col pr-2 small:pr-4">
                   <Text className="text-[12px] small:text-small-semi text-foreground leading-tight">Quick Prescription</Text>
                   <Text className="text-[9px] small:text-[10px] text-muted-foreground dark:text-foreground/40 leading-tight">Get meds in 2 clicks</Text>
                </div>
                <LocalizedClientLink href="/account">
                   <Button variant="secondary" className="bg-secondary text-white hover:bg-secondary/90 border-transparent h-8 small:h-10 px-3 small:px-4 font-black text-xs small:text-sm">
                      UPLOAD
                   </Button>
                </LocalizedClientLink>
              </div>
           </div>
        </div>

      </div>
    </div>
  )
}

export default Hero
