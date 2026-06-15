import React from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
    const options = {
        background: {
            color: {
                value: "transparent",
            },
        },
        fpsLimit: 60,
        interactivity: {
            detectsOn: "window",
            events: {
                onClick: {
                    enable: false,
                },
                onHover: {
                    enable: true,
                    mode: "grab",
                },
            },
            modes: {
                grab: {
                    distance: 180,
                    links: {
                        opacity: 0.35,
                        color: "#ff1e27"
                    }
                }
            },
        },
        particles: {
            color: {
                value: "#ff1e27",
            },
            links: {
                color: "#ff1e27",
                distance: 125,
                enable: true,
                opacity: 0.12,
                width: 1,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                    default: "out",
                },
                random: false,
                speed: 0.5,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 65,
            },
            opacity: {
                value: 0.4,
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 2 },
            },
        },
        detectRetina: true,
    };

    const initParticles = async (engine) => {
        await loadSlim(engine);
    };

    return (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }}>
            <ParticlesProvider init={initParticles}>
                <Particles
                    id="tsparticles"
                    options={options}
                />
            </ParticlesProvider>
        </div>
    );
}
