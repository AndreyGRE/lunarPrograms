import Button from "./Button";
import Input from "./Input";
export default function SerchPanel() {
    return (
        <div className="flex flex-col gap-4 items-center">
            <div className="flex gap-4">
                <Input type="text" placeholder="Имя" />
                <Input type="text" placeholder="Вакансия" />
                <Input type="text" placeholder="+71234567891" />
            
            </div> 
            <div className="flex gap-4">
                <Button>Добавить участника</Button>
                <Button>Очистить книгу</Button>
                <Button>Найти</Button>
            </div>
        </div> 
    );
}
