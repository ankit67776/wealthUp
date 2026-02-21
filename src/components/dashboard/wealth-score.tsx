'use client';

export function WealthScore() {
  const score = 43;
  // Approximate circumference of the elliptical arc path
  const arcLength = 475;
  const strokeDashoffset = arcLength - (score / 100) * arcLength;

  return (
    <div className="relative w-full max-w-[414px] h-[313px] flex flex-col items-center justify-between font-body">
      
      {/* Top section with gauge and tooltip */}
      <div className="relative w-full flex-1 flex items-center justify-center mt-4">
        
        {/* Tooltip */}
        <div className="absolute top-0 right-[calc(50%-220px)] w-[192px] z-20">
          <div className="relative">
            <div className="bg-white rounded-lg py-2 px-3 shadow-[0px_8px_16px_-2px_rgba(27,33,44,0.12)]">
              <p className="text-sm text-left leading-[20px]" style={{color: '#294F7C'}}>
                You need <span className="font-bold">+27 points</span> to reach a <span className="font-bold">good</span> score of <span className="font-bold">70</span>
              </p>
            </div>
            <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[14px] border-t-white" />
          </div>
        </div>

        {/* Dashed Line */}
        <svg className="absolute w-full h-full top-0 left-0 pointer-events-none" viewBox="0 0 414 250">
           <line x1="288" y1="89" x2="255" y2="72" stroke="#7A7A7A" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {/* Gauge */}
        <div className="relative w-[398px] h-[221px] flex items-center justify-center">
          <div 
            className="absolute w-full h-full rounded-[16px] shadow-[0px_0px_28px_0px_rgba(209,230,255,0.6)]" 
            style={{background: 'rgba(255, 255, 255, 1)'}}
          />
          <div 
            className="absolute w-[352px] h-[181px] rounded-[30px]" 
            style={{
              background: 'rgba(247, 247, 247, 1)',
              boxShadow: '0px 0px 4px 0px rgba(0, 0, 0, 0.08) inset'
            }}
          />
          
          <svg className="absolute w-full h-full" viewBox="0 0 398 221">
            <defs>
              <linearGradient id="score-gradient-final" gradientTransform="rotate(130)">
                <stop offset="30%" stopColor="#FF6969" />
                <stop offset="75%" stopColor="#FFBC70" />
                <stop offset="115%" stopColor="#7EFF7E" />
              </linearGradient>
            </defs>
            <path
              d="M 60 175 A 140 80 0 0 1 338 175"
              stroke="url(#score-gradient-final)"
              strokeWidth="27"
              fill="none"
              strokeLinecap="round"
              transform="translate(0, -50)"
              strokeDasharray={arcLength}
              strokeDashoffset={strokeDashoffset}
              style={{transition: 'stroke-dashoffset 1.5s ease-in-out'}}
            />
          </svg>

          <div className="relative flex flex-col items-center justify-center z-10">
            <span className="font-bold text-[80px] leading-none" style={{color: 'rgba(255, 106, 106, 1)'}}>{score}</span>
            <span className="text-lg font-semibold tracking-[0.05em] text-center mt-2" style={{color: 'rgba(41, 79, 124, 1)'}}>
              Current WealthUp Score
            </span>
          </div>
        </div>
      </div>
      
      {/* Bottom Text */}
      <div className="w-full text-center pb-1">
        <p className="text-base italic" style={{color: 'rgba(72, 104, 142, 1)'}}>
          <span className="font-light">Better than </span>
          <span className="font-bold">46%</span>
          <span className="font-light"> of peers</span>
        </p>
      </div>
    </div>
  );
}
