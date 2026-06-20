import EmptyState from "@/Components/EmptyState";
import Header from "@/Components/Header";
import LoadingSpinner from "@/Components/LoadingSpinner";
import TodoInput from "@/Components/TodoInput";
import TodoItem from "@/Components/TodoItem";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { Alert, FlatList, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
type Todo = Doc<"todos">;
export default function Index() {
  const [editText, setEditText] = useState("");
  const [editingId, setEditingId] = useState<Id<"todos"> | null>(null);
  const { colors } = useTheme();
  const todos = useQuery(api.todos.getTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const homeStyles = createHomeStyles(colors);
  const isLoading = todos === undefined;
  if (isLoading) return <LoadingSpinner />;
  const handleToggleTodo = async (id: Id<"todos">) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.error("Error Toggling Todo");
      Alert.alert("Error", "failed to Toggle Todo");
    }
  };
  const handleDeleteTodo = async (id: Id<"todos">) => {
    try {
      Alert.alert("Delete Todo", "Are you  sure want to delete this todo?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteTodo({ id });
          },
        },
      ]);
    } catch (error) {
      console.error("Error Deleting Todo");
      Alert.alert("Error", "failed to Delete Todo");
    }
  };
  const handleEditTodo = (todo: Todo) => {
    setEditText(todo.text);
    setEditingId(todo._id);
  };

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <TodoItem
      item={item}
      isEditing={editingId === item._id}
      editText={editText}
      setEditText={setEditText}
      editingId={editingId}
      setEditingId={setEditingId}
      homeStyles={homeStyles}
      colors={colors}
      handleToggleTodo={handleToggleTodo}
      handleDeleteTodo={handleDeleteTodo}
      handleEditTodo={handleEditTodo}
    />
  );
  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header />
        <TodoInput />
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
