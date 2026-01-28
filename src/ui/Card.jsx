export default function Card({ num, title, text }) {
    return (
        <div className="rounded-[20px] bg-[#111] p-6">
            <h2 className="text-[116px] text-[#8491A0]">
                {num.toString().padStart(2, "0")}
            </h2>


            <h3 className="my-5 text-[24px] font-bold">
                <span
                    className={
                        num % 3 === 1
                            ? "text-[#3CC74E]"
                            : num % 3 === 2
                                ? "text-[#609BFF]"
                                : "text-[#E95D90]"
                    }
                >
                    {title.split(" ")[0]}
                </span>{" "}
                {title.split(" ").slice(1).join(" ")}
            </h3>


            <p className="text-[#8491A0]">{text}</p>
        </div>
    );
}