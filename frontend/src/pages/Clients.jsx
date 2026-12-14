import ManagementPage from "../components/ManagementPage";

const fields = [
  {
    name: "name",
    label: "Client Name",
    required: true,
    placeholder: "Enter client name",
  },
  {
    name: "companyName",
    label: "Company Name",
    required: true,
    placeholder: "Enter company name",
  },
  {
    name: "websiteUrl",
    label: "Website URL",
    type: "url",
    required: true,
    placeholder: "https://example.com",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "client@example.com",
  },
];

export default function Clients() {
  return (
    <ManagementPage
      title="Clients"
      subtitle="Manage your SEO clients and company information."
      resource="clients"
      singular="Client"
      fields={fields}
    />
  );
}