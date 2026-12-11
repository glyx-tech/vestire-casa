"use client";
import { useState } from "react";

const WHATSAPP = "910000000000"; // ← your number: country code + number, no + or spaces

export default function ContactForm() {
    const [f, setF] = useState({ name: "", phone: "", type: "Living room", msg: "" });
    const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setF({ ...f, [k]: e.target.value });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `Hi VESTIRE CASA! I'd like a free home visit.\nName: ${f.name}\nPhone: ${f.phone}\nRoom: ${f.type}\nNotes: ${f.msg}`;
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
    };

    return (
        <form className="form" onSubmit={submit}>
            <input required placeholder="Your name" value={f.name} onChange={set("name")} />
            <input required placeholder="Phone number" value={f.phone} onChange={set("phone")} />
            <select value={f.type} onChange={set("type")}>
                <option>Living room</option>
                <option>Bedroom</option>
                <option>Office</option>
                <option>Whole house</option>
            </select>
            <textarea rows={4} placeholder="Tell us about your windows" value={f.msg} onChange={set("msg")} />
            <button className="btn" type="submit">Request Free Visit →</button>
        </form>
    );
}