import BackgroundImage from "@/resources/images/Forsidemedslagord.png";



export const Background = () => {
    return <img
        alt=""
        src={BackgroundImage}
        className="absolute inset-0 -z-10 size-full object-cover not-dark:hidden"
    />
}