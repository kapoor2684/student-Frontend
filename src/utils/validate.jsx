export function validate(form) {
    const errs = {};

    if (!form.name.trim()) {
        errs.name = "Name is required";
    }

    if (!form.email.trim()) {
        errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errs.email = "Invalid email format";
    }

    if (!form.phone.trim()) {
        errs.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) {
        errs.phone = "Enter a valid 10-digit phone number";
    }

    if (!form.dob) {
        errs.dob = "Date of birth is required";
    }

    if (!form.department) {
        errs.department = "Department is required";
    }

    return errs;
}