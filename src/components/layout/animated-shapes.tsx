export function AnimatedShapes() {
    return (
      <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-48 h-48 bg-primary/20 rounded-2xl animate-float-1" style={{borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70% '}}></div>
        <div className="absolute top-[20%] right-[10%] w-40 h-40 border-[16px] border-accent/20 rounded-2xl animate-float-2" style={{borderRadius: '80% 20% 50% 50% / 50% 50% 50% 50%'}}></div>
        <div className="absolute bottom-[15%] left-[20%] w-64 h-64 bg-secondary/20 rounded-2xl animate-float-3 -rotate-45" style={{borderRadius: '50% 50% 30% 70% / 70% 30% 70% 30%'}}></div>
        <div className="absolute bottom-[5%] right-[5%] w-52 h-52 border-8 border-dashed border-primary/20 animate-spin-slow" style={{borderRadius: '40% 60% 60% 40% / 70% 50% 50% 30%'}}></div>
        <div className="absolute top-[50%] left-[50%] w-32 h-32 bg-accent/10 animate-float-4" style={{borderRadius: '70% 30% 50% 50% / 50% 70% 30% 50%'}}></div>
        <div className="absolute top-[80%] left-[10%] w-52 h-52 border-2 border-secondary/20 animate-float-2" style={{borderRadius: '20% 80% 40% 60% / 60% 40% 60% 40%'}}></div>
        <div className="absolute top-[60%] right-[15%] w-32 h-32 bg-primary/10 animate-float-1 -rotate-12" style={{borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'}}></div>
      </div>
    );
  }
  