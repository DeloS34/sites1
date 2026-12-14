"use client";

export function Hero3D() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080808]" aria-label="Bodybuilder training in a gym">
      <img
        src="https://images.unsplash.com/photo-1639496908153-e89e77ea95f2?auto=format&fit=crop&w=2000&q=85"
        alt="Bodybuilder training with a barbell in a gym"
        className="h-full w-full object-cover object-[50%_34%] opacity-80"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,transparent_0%,rgba(8,8,8,.12)_42%,#080808_100%)]" />
    </div>
  );
}
