interface SpecialHeaderProbs {
  title: string
  size: "small" | "medium" | "large"
}

export default function SpecialHeader({ title, size }: SpecialHeaderProbs) {
  return (
    <h1
      className={`font-bold w-fit ${size === "large" ? "text-xl sm:text-2xl" : size === "medium" ? "text-base sm:text-xl" : "text-base"} relative before:absolute before:w-1/3 before:h-1 mb-10 before:-bottom-4 before:bg-(--main-color)`}
    >
      {title}
    </h1>
  )
}
