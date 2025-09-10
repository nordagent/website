import { useState } from "react";
import Logo1 from "@/resources/images/Nordagent1.png";
import Logo2 from "@/resources/images/Nordagent2.png";

export const Index = () => {
    const [clicked, setClicked] = useState(false);

    return (
        <div className="flex items-center gap-4">
            <a
                href="https://music.apple.com/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <button
                    onClick={() => setClicked(true)}
                    className={`px-4 py-2 rounded text-white transition-colors ${
                        clicked ? "bg-blue-600" : "bg-gray-600 hover:bg-gray-700"
                    }`}
                >
                    Apple Music
                </button>
            </a>
            <img src={Logo1} alt="Nordagent logo 1" className="" />
            <img src={Logo2} alt="Nordagent logo 2" className="" />
        </div>
    );
};