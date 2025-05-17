export default function AnimatedBG() {
    return(
      <div className="absolute inset-0 z-0">
        {/* Animated electronic background */}
        {/* Grid lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

        {/* Animated circles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Electronic circuit lines */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M0,50 L100,50"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-1"
            ></path>
            <path
              d="M20,0 L20,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-2"
            ></path>
            <path
              d="M40,0 L40,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-3"
            ></path>
            <path
              d="M60,0 L60,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-4"
            ></path>
            <path
              d="M80,0 L80,100"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-5"
            ></path>
            <path
              d="M0,25 L100,25"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-6"
            ></path>
            <path
              d="M0,75 L100,75"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-purple-400 animate-circuit-7"
            ></path>
          </svg>
        </div>

        {/* Particles */}
        <div className="particles absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle absolute bg-purple-400/30 rounded-full"
              style={{
                width: `${Math.random() * 5 + 1}px`,
                height: `${Math.random() * 5 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                animationDelay: `${Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    )
}