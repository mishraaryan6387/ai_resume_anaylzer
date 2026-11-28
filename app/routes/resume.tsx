import {useEffect, useState} from "react";
import {Link, useParams} from "react-router";
import Navbar from "~/components/Navbar";
import ScoreCircle from "~/components/ScoreCircle";
import {resumes} from "~/constants";
import {usePuterStore} from "~/lib/puter";

const Resume = () => {
    const {id} = useParams();
    const {fs, kv, puterReady} = usePuterStore();
    const [resume, setResume] = useState<Resume | null>(null);
    const [imageUrl, setImageUrl] = useState<string>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;
        let objectUrl: string | undefined;

        const loadResume = async () => {
            const fallback = resumes.find((item) => item.id === id);
            let loadedResume: Resume | undefined;

            if (puterReady && id) {
                const stored = await kv.get(`resume:${id}`);
                if (stored) {
                    loadedResume = JSON.parse(stored) as Resume;
                }
            }

            if (!active) return;
            const currentResume = loadedResume ?? fallback;
            setResume(currentResume ?? null);

            if (currentResume?.imagePath && puterReady) {
                const image = await fs.read(currentResume.imagePath);
                if (image && active) {
                    objectUrl = URL.createObjectURL(image);
                    setImageUrl(objectUrl);
                }
            }

            if (active) setIsLoading(false);
        };

        loadResume().catch(() => {
            if (active) setIsLoading(false);
        });

        return () => {
            active = false;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [fs, id, kv, puterReady]);

    if (isLoading) {
        return <main className="min-h-screen bg-[url('/images/bg-main.svg')] bg-cover"/>;
    }

    if (!resume) {
        return (
            <main className="min-h-screen bg-[url('/images/bg-main.svg')] bg-cover">
                <Navbar/>
                <section className="main-section">
                    <h1>Resume not found</h1>
                    <Link to="/" className="primary-button">Back to home</Link>
                </section>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar/>
            <section className="main-section">
                <div className="page-heading">
                    <h1>{resume.companyName ?? "Resume"}</h1>
                    <h2>{resume.jobTitle ?? "Resume analysis"}</h2>
                </div>
                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div className="gradient-border">
                        <img
                            src={imageUrl ?? resume.imagePath}
                            alt={`${resume.companyName ?? "Uploaded"} resume`}
                            className="w-full object-contain"
                        />
                    </div>
                    <div className="flex flex-col gap-6">
                        <ScoreCircle score={resume.feedback.overallScore}/>
                        {([
                            ["ATS", resume.feedback.ATS],
                            ["Tone and style", resume.feedback.toneAndStyle],
                            ["Content", resume.feedback.content],
                            ["Structure", resume.feedback.structure],
                            ["Skills", resume.feedback.skills],
                        ] as const).map(([key, section]) => (
                            <section key={key} className="rounded-2xl bg-white p-5 shadow">
                                <h3 className="text-xl font-semibold capitalize">{key}</h3>
                                <p className="text-gray-600">Score: {section.score}/100</p>
                                <ul className="mt-2 list-disc pl-5 text-gray-700">
                                    {section.tips.map((tip) => (
                                        <li key={tip.tip}>{tip.tip}</li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Resume;
