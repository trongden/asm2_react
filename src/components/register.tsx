import { useMutation } from "@tanstack/react-query";
import { Button, Form, Input } from "antd";
import toast from "react-hot-toast";
import { authServices, type IRegisterPayload } from "../services/auth";

const Register = () => {
  const mutation = useMutation({
    mutationFn: authServices.register,
    onSuccess: () => {
      toast.success("Register successfully");
    },
  });

  const handleRegister = (data: IRegisterPayload) => {
    mutation.mutate(data);
  };
  return (
    <div>
      <Form onFinish={handleRegister}>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
        >
          <Input type="email" />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Register;