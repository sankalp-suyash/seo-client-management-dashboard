import ManagementPage from "../components/ManagementPage";

const fields = [
  {
    name: "client",
    label: "Client",
    type: "select",
    required: true,
  },
  {
    name: "title",
    label: "Task Title",
    required: true,
    placeholder: "Enter task title",
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Describe the SEO task",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    required: true,
    defaultValue: "Pending",
    options: [
      { value: "Pending", label: "Pending" },
      { value: "In Progress", label: "In Progress" },
      { value: "Completed", label: "Completed" },
    ],
  },
];

export default function Tasks() {
  return (
    <ManagementPage
      title="SEO Tasks"
      subtitle="Organize, assign and track SEO tasks for your clients."
      resource="tasks"
      singular="Task"
      fields={fields}
      needsClient
    />
  );
}