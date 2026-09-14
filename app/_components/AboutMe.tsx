'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

import { MY_EDUCATION, MY_CERTIFICATIONS, LANGUAGES_SPOKEN } from '@/lib/data';

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade">
                    I believe in a user centered design approach, ensuring that
                    every project I work on is tailored to meet the specific
                    needs of its users.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade">
                            Hi, I&apos;m Akshay Jaiswal.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[500px]">
                            <p className="slide-up-and-fade">
                                I&apos;m a frontend web developer dedicated to
                                turning ideas into creative solutions. I
                                specialize in creating seamless and intuitive
                                user experiences.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                My approach focuses on creating scalable,
                                high-performing solutions tailored to both user
                                needs and business objectives. By prioritizing
                                performance, accessibility, and responsiveness,
                                I strive to deliver experiences that not only
                                engage users but also drive tangible results.
                            </p>

                            <div className="mt-8 pt-6 border-t border-border/40 space-y-4 slide-up-and-fade">
                                <div>
                                    <h4 className="text-foreground font-semibold text-lg">Education</h4>
                                    <p className="text-base text-muted-foreground">
                                        {MY_EDUCATION[0].degree} • {MY_EDUCATION[0].institution} ({MY_EDUCATION[0].year})
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-foreground font-semibold text-lg">Certifications</h4>
                                    <p className="text-base text-muted-foreground">
                                        {MY_CERTIFICATIONS[0].title} ({MY_CERTIFICATIONS[0].date})
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-foreground font-semibold text-lg">Languages</h4>
                                    <p className="text-base text-muted-foreground">
                                        {LANGUAGES_SPOKEN.map((l) => `${l.name} (${l.level})`).join(' • ')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
