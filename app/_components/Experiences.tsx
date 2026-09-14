'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EXPERIENCE } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Experiences = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 60%',
                    end: 'bottom 50%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from('.experience-item', {
                y: 50,
                opacity: 0,
                stagger: 0.3,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 20%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    return (
        <section className="py-section" id="my-experience">
            <div className="container" ref={containerRef}>
                <SectionTitle title="My Experience" />

                <div className="grid gap-14">
                    {MY_EXPERIENCE.map((item) => (
                        <div key={item.title} className="experience-item flex flex-col md:flex-row md:justify-between md:items-start gap-y-3 gap-x-6">
                            <div className="grow">
                                <p className="text-xl text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1">
                                    <span>{item.company}</span>
                                    {item.location && (
                                        <>
                                            <span className="text-muted-foreground/40">•</span>
                                            <span className="text-lg opacity-85">{item.location}</span>
                                        </>
                                    )}
                                </p>
                                <p className="text-5xl font-anton leading-none mt-3.5 mb-2.5">
                                    {item.title}
                                </p>
                                {item.description && (
                                    <p className="text-lg text-muted-foreground/80 mt-2.5 max-w-[600px]">
                                        {item.description}
                                    </p>
                                )}
                                {item.highlights && item.highlights.length > 0 && (
                                    <ul className="mt-3.5 space-y-2 max-w-[700px] text-muted-foreground list-disc list-inside text-base leading-relaxed">
                                        {item.highlights.map((h, i) => (
                                            <li key={i} className="pl-1">
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <p className="text-lg text-muted-foreground whitespace-nowrap md:text-right md:pt-1">
                                {item.duration}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experiences;
