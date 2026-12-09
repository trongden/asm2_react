import { useEffect } from "react";
import { Button, Form, Input, Select } from "antd";
import { useNavigate, useParams } from "react-router";
import { BookService, type IBook } from "../services/Book";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const UpdateBook = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [form] = Form.useForm<Omit<IBook, "id">>();
    const queryClient = useQueryClient();

    const { data: Book} = useQuery({
        queryKey: ['Book', id],
        queryFn: () => BookService.fetchBookById(Number(id)),
    });

    const mutation = useMutation({
        mutationFn: (values: Omit<IBook, "id">) =>
            BookService.updateBook(Number(id), values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Books'] });
            queryClient.invalidateQueries({ queryKey: ['Book', id] });
            navigate('/Books');
        },
    });

    useEffect(() => {
        if (Book) {
            form.setFieldsValue(Book);
        }
    }, [Book]);

    const handleBook = (values: Omit<IBook, "id">) => {
        mutation.mutate(values);
    };

  return (
    <>
      <h1>Create Book</h1>
      <Form layout="vertical" form={form} onFinish={handleBook}>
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

export default UpdateBook;
