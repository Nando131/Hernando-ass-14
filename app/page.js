"use client";

import { Form, Input, Select, Button } from "antd";

export default function Page() {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log("Form Data:", values);
  };

  return (
    <div className="container">
      <h1 className="title">Extracurricular Registration</h1>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="formBox"
      >
        {/* Student Name */}
        <Form.Item
          label="Student Name"
          name="studentName"
          rules={[{ required: true, message: "Please enter your name" }]}
        >
          <Input placeholder="Enter your name" />
        </Form.Item>

        {/* Grade */}
        <Form.Item
          label="Grade"
          name="grade"
          rules={[{ required: true, message: "Please select your grade" }]}
        >
          <Select placeholder="Select your grade">
            <Select.Option value="X">X</Select.Option>
            <Select.Option value="XI">XI</Select.Option>
            <Select.Option value="XII">XII</Select.Option>
          </Select>
        </Form.Item>

        {/* Extracurricular */}
        <Form.Item
          label="Extracurricular Activity"
          name="activity"
          rules={[{ required: true, message: "Please select an activity" }]}
        >
          <Select placeholder="Select an activity">
            <Select.Option value="Basketball">Basketball</Select.Option>
            <Select.Option value="Futsal">Futsal</Select.Option>
            <Select.Option value="Music">Music</Select.Option>
            <Select.Option value="Flag Raising Team">Flag Raising Team</Select.Option>
          </Select>
        </Form.Item>

        {/* Reason */}
        <Form.Item
          label="Reason for Joining"
          name="reason"
          rules={[
            { required: true, message: "Please enter your reason" },
            { min: 10, message: "Reason must be at least 10 characters" },
          ]}
        >
          <Input.TextArea rows={4} placeholder="Explain why you want to join..." />
        </Form.Item>

        {/* Button */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
