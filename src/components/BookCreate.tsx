import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, Select } from "antd";
import { BookService, type IBook } from "../services/Book";
import { useNavigate } from "react-router";

const CreateBook = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: BookService.createBook,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['students'] })
      navigate('/students');
    },
  })
  const handleBook = (values: IBook) => {
    mutation.mutate(values)
  };
  return (
    <>
      <Form layout="vertical" onFinish={handleBook}>
        <Form.Item label="Name" name="name" rules={[{ required: true, message: "Please input the book name!" }]}><Input placeholder="Book name" /></Form.Item>
        <Form.Item label="Type" name="type" rules={[{ required: true, message: "Please input the book type!" }]}><Input placeholder="Book type" /></Form.Item>
        <Form.Item label="Check-in" name="checkin" rules={[{ required: true, message: "Please select the check-in date!" }]}><Input type="date" /></Form.Item>
        <Form.Item label="Check-out" name="checkout" rules={[{ required: true, message: "Please select the check-out date!" }]}><Input type="date" /></Form.Item>
        <Form.Item label="Status" name="status" initialValue="available" rules={[{ required: true, message: "Please select the book status!" }]}>
            <Select options={[{ value: "available", label: "Available" }, { value: "borrowed", label: "Borrowed" }]} />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={mutation.isPending}>Create book</Button>
      </Form>
    </>
  );
};

export default CreateBook;
