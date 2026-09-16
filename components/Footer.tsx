import { GENERAL_INFO } from '@/lib/data';

const Footer = () => {
    return (
        <footer className="text-center pb-5" id="contact">
            <div className="container">
                <p className="text-lg">Have a project in mind?</p>
                <a
                    href={`mailto:${GENERAL_INFO.email}`}
                    className="text-3xl sm:text-4xl font-anton inline-block mt-5 mb-10 hover:underline"
                >
                    {GENERAL_INFO.email}
                </a>
            </div>
            <p className="text-xs text-center mt-6 text-gray-500">
                Design adapted from{' '}
                <a
                    href="https://tajmirul.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-gray-300 transition-colors"
                >
                    Tajmirul Islam&apos;s portfolio
                </a>
            </p>
        </footer>
    );
};

export default Footer;
