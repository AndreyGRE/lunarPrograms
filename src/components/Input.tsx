export default function SerchPanel( {type, placeholder} : {type: string, placeholder: string}): React.ReactElement {
    return (
        <input
            className="rounded-md bg-gray-200 px-2 py-1 text-xl"
            type={type}
            placeholder={placeholder}
        />
    );
}
