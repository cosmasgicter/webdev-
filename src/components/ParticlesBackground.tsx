import Particles from "@tsparticles/react"

export interface ParticlesBackgroundProps {
  id?: string
  className?: string
  particleCount?: number
  speed?: number
  opacity?: number
  size?: {
    min: number
    max: number
  }
  colors?: string[]
  enableHover?: boolean
  enableClick?: boolean
  connections?: boolean
}

const ParticlesBackground = ({
  id = "tsparticles",
  className = "",
  particleCount = 50,
  speed = 0.5,
  opacity = 0.5,
  size = { min: 1, max: 3 },
  colors = ["#00CED1", "#8B5CF6", "#FF6B35", "#32CD32"],
  enableHover = true,
  enableClick = false,
  connections = true,
}: ParticlesBackgroundProps) => {
  return (
    <Particles
      id={id}
      className={className}
      options={{
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: {
              enable: enableClick,
              mode: "push",
            },
            onHover: {
              enable: enableHover,
              mode: "repulse",
            },
          },
          modes: {
            push: {
              quantity: 4,
            },
            repulse: {
              distance: 200,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: colors,
          },
          links: {
            color: "#ffffff",
            distance: 150,
            enable: connections,
            opacity: 0.2,
            width: 1,
          },
          move: {
            enable: true,
            speed: speed,
            direction: "none",
            random: false,
            straight: false,
            outModes: {
              default: "bounce",
            },
          },
          number: {
            density: {
              enable: true,
              width: 1920,
              height: 1080,
            },
            value: particleCount,
          },
          opacity: {
            value: opacity,
            animation: {
              enable: true,
              speed: 1,
              sync: false,
            },
          },
          shape: {
            type: "circle",
          },
          size: {
            value: size.max,
            animation: {
              enable: true,
              speed: 2,
              sync: false,
            },
          },
        },
        detectRetina: true,
        responsive: [
          {
            maxWidth: 768,
            options: {
              particles: {
                number: {
                  value: Math.floor(particleCount * 0.6),
                },
                move: {
                  speed: speed * 0.7,
                },
              },
            },
          },
        ],
      }}
    />
  )
}

export default ParticlesBackground
