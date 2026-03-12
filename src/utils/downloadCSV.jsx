import { calcAge } from "./calcAge";


export function downloadCSV(rows) {
    const headers = ["Name", "Email", "Phone", "DOB", "Age", "Department"];

    const lines = [
        headers.join(","),
        ...rows.map((r) =>
            [r.name, r.email, r.phone, r.dob, calcAge(r.dob), r.department]
                .map((v) => `"${v}"`)
                .join(",")
        ),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
    URL.revokeObjectURL(url);
}