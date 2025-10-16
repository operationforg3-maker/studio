export function AnimatedShapes() {
    return (
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[10%] left-[5%] w-32 h-32 bg-primary/20 rounded-full animate-float-1"></div>
        <div className="absolute top-[20%] right-[10%] w-24 h-24 border-[16px] border-accent/20 rounded-lg animate-float-2"></div>
        <div className="absolute bottom-[15%] left-[20%] w-48 h-48 bg-secondary/20 rounded-xl animate-float-3 -rotate-45"></div>
        <div className="absolute bottom-[5%] right-[5%] w-28 h-28 border-8 border-dashed border-primary/20 rounded-full animate-spin-slow"></div>
        <div className="absolute top-[50%] left-[50%] w-16 h-16 bg-accent/10 rounded-full animate-float-4"></div>
        <div className="absolute top-[80%] left-[10%] w-36 h-36 border-2 border-secondary/20 rounded-full animate-float-2"></div>
         <div className="absolute top-[60%] right-[15%] w-20 h-20 bg-primary/10 rounded-lg animate-float-1 -rotate-12"></div>
      </div>
    );
  }
  