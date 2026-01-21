import JoditEditor from "jodit-react";
import { Label } from "../label/Label";
import "./TextEditor.css";

export interface ITextEditor {
    label?: string;
    value: string;
    onChange: (newValue: string) => void;
    disabled?: boolean;
}

const TextEditor = ({ label, value, onChange, disabled }: ITextEditor) => {
    return (
        <div className="text-editor">
            <Label label={label} />
            <JoditEditor
                value={value}
                onBlur={onChange}
                config={{ disabled }}
            />
        </div>
    );
};

export default TextEditor;
