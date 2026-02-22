export function Button({ text }: { text: string }) {
  return (
    <button className=" bg-black hover:bg-red-500 text-red-500">{text}</button>
  );
}
