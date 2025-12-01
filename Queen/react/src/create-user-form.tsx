import {
  JSX,
  useState,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
} from "react";

interface CreateUserFormProps {
  setUserWasCreated: Dispatch<SetStateAction<boolean>>;
}

function CreateUserForm({ setUserWasCreated }: CreateUserFormProps) {
  const [error, setError] = useState<JSX.Element | null>(null);
  finalSubmit();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    console.log(Object.fromEntries(formData.entries()));
    const formDataEntries = Object.fromEntries(formData.entries());
    const username = formDataEntries.Username as string;
    const password = formDataEntries.Password as string;

    const messages = [];

    if (!username && !password) {
      messages.push("Username and Password is required and cannot be empty");
    } else {
      if (!username) messages.push("Username is required and cannot be empty");
      if (!password) messages.push("Password is required and cannot be empty");
    }

    if (password) {
      const passwordValidation = validatePassword(password);
      if (passwordValidation.length > 0) {
        messages.push(...passwordValidation);
      }
    }
    if (messages.length > 0) {
      setError(<ValidationMessage messages={messages} />);
      return;
    }

    setError(null);

    const response = await submitData();

    if (response === 401 || response === 403) {
      setError(
        <ValidationMessage
          messages={["Not authenticated to access this resource."]}
        />
      );
    } else if (response === 500) {
      setError(
        <ValidationMessage
          messages={["Something went wrong, please try again."]}
        />
      );
    } else if (password === "Password123" && response !== 200) {
      setError(
        <ValidationMessage
          messages={[
            "Sorry, the entered password is not allowed, please try a different one.",
          ]}
        />
      );
    } else if (response === 200) {
      setUserWasCreated(true);
    }
  };

  const handleSubmit1 = async () => {
    const response = await submitData();
    console.log("response ", response);
  };

  return (
    <div style={formWrapper}>
      <form style={form} onSubmit={handleSubmit1}>
        {/* make sure the username and password are submitted */}
        {/* make sure the inputs have the accessible names of their labels */}
        <label style={formLabel}>Username</label>
        <input style={formInput} type="text" name="Username" />

        <label style={formLabel}>Password</label>
        <input style={formInput} type="password" name="Password" />

        {/* <button style={formButton} type="submit">
          Create User
        </button> */}
        <button style={formButton} type="submit">
          Create User
        </button>
        {error}
      </form>
    </div>
  );
}

function finalSubmit() {
  const url =
    "https://api.challenge.hennge.com/challenges/frontend-password-validation/001";
  const email = "your-email@example.com";
  const password = "HENNGECHALLENGE";
  const encodedCredentials = btoa(`${email}:${password}`);

  const data = {
    contact_email: email,
    github_url: "https://gist.github.com/YOUR_ACCOUNT/GIST_ID",
    solution_framework: "react",
  };

  fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${encodedCredentials}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.error("Error:", error));
}

function ValidationMessage({ messages }: { messages: string[] }) {
  return (
    <ul style={errorWrapper}>
      {messages.map((message: string, index: number) => (
        <li key={index} style={errorMessage}>
          {message}
        </li>
      ))}
    </ul>
  );
}

async function submitData() {
  const email = "angelneethu.work@gmail.com";
  const password = "HENNGECHALLENGE";
  const encodedCredentials = btoa(`${email}:${password}`);

  const apiEndpoint =
    "https://api.challenge.hennge.com/challenges/frontend-password-validation/001";
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Basic ${encodedCredentials}`,
  };

  try {
    const response = await fetch(apiEndpoint, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        contact_email: "angelneethu.work@gmail.com",
        // contact_email: "abc@yopmail.com",
        github_url:
          "https://gist.github.com/angelneethuej/76b8d864600abacf7af30819d356cb95",
        solution_framework: "react",
      }),
    });

    return response.status;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

function validatePassword(password: string) {
  const messages = [];

  if (password.length < 10) {
    messages.push("Password must be at least 10 characters long");
  }
  if (password.length > 24) {
    messages.push("Password must be at most 24 characters long");
  }
  if (/\s/.test(password)) {
    messages.push("Password cannot contain spaces");
  }
  if (!/\d/.test(password)) {
    messages.push("Password must contain at least one number");
  }
  if (!/[a-z]/.test(password)) {
    messages.push("Password must contain at least one lowercase letter");
  }
  if (!/[A-Z]/.test(password)) {
    messages.push("Password must contain at least one uppercase letter");
  }

  return messages;
}

export { CreateUserForm };

const errorMessage: CSSProperties = {
  color: "#c90076",
};

const errorWrapper: CSSProperties = {
  padding: "1rem",
};

const formWrapper: CSSProperties = {
  maxWidth: "500px",
  width: "80%",
  backgroundColor: "#efeef5",
  padding: "24px",
  borderRadius: "8px",
};

const form: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const formLabel: CSSProperties = {
  fontWeight: 700,
};

const formInput: CSSProperties = {
  outline: "none",
  padding: "8px 16px",
  height: "40px",
  fontSize: "14px",
  backgroundColor: "#f8f7fa",
  border: "1px solid rgba(0, 0, 0, 0.12)",
  borderRadius: "4px",
};

const formButton: CSSProperties = {
  outline: "none",
  borderRadius: "4px",
  border: "1px solid rgba(0, 0, 0, 0.12)",
  backgroundColor: "#7135d2",
  color: "white",
  fontSize: "16px",
  fontWeight: 500,
  height: "40px",
  padding: "0 8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "8px",
  alignSelf: "flex-end",
  cursor: "pointer",
};
