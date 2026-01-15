
export default function Button({ children } : { children: string }): React.ReactElement {
    return (
        <button className="rounded-md bg-gray-200 px-2 py-1 text-xl cursor-pointer">
            {children}
        </button>
    );
}
