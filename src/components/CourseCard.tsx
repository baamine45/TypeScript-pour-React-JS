import React from "react";

type  CourseCardProps = {
    title: string;
    teacher: string;
    credits: number;
};

export default function CourseCard({ title, teacher, credits }: CourseCardProps) {
    return (
        <div>
            <h1>{title}</h1>
            <h2>Enseignant : {teacher}</h2>
            <p>Crédits : {credits}</p>
        </div>
    );
}