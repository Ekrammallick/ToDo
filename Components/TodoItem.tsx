import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import EditState from "./EditState";
import { Doc, Id } from "@/convex/_generated/dataModel";

type Todo = Doc<"todos">;

interface TodoItemProps {
  item: Todo;
  isEditing: boolean;
  editText: string;
  setEditText: React.Dispatch<React.SetStateAction<string>>;
  editingId: Id<"todos"> | null;
  setEditingId: React.Dispatch<
    React.SetStateAction<Id<"todos"> | null>
  >;
  homeStyles: any;
  colors: any;
  handleToggleTodo: (id: Id<"todos">) => void;
  handleDeleteTodo: (id: Id<"todos">) => void;
  handleEditTodo: (todo: Todo) => void;
}

export default function TodoItem({
  item,
  isEditing,
  editText,
  setEditText,
  editingId,
  setEditingId,
  homeStyles,
  colors,
  handleToggleTodo,
  handleDeleteTodo,
  handleEditTodo,
}: TodoItemProps) {
  return (
    <View style={homeStyles.todoItemWrapper}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={homeStyles.todoItem}
      >
        <TouchableOpacity
          style={homeStyles.checkbox}
          onPress={() => handleToggleTodo(item._id)}
        >
          <LinearGradient
            colors={
              item.isCompleted
                ? colors.gradients.success
                : colors.gradients.muted
            }
            style={[ homeStyles.checkboxInner, { borderColor: item.isCompleted ? "transparent" : colors.border, }, ]}
          >
            {item.isCompleted && (
              <Ionicons name="checkmark" size={18} color="#fff" />
            )}
          </LinearGradient>
        </TouchableOpacity>

        {isEditing ? (
          <EditState
            editText={editText}
            setEditText={setEditText}
            editingId={editingId}
            setEditingId={setEditingId}
          />
        ) : (
          <View style={homeStyles.todoTextContainer}>
            <Text
              style={[
                homeStyles.todoText,
                item.isCompleted && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                },
              ]}
            >
              {item.text}
            </Text>

            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={() => handleEditTodo(item)}>
                <LinearGradient
                  colors={colors.gradients.warning}
                  style={homeStyles.actionButton}
                >
                  <Ionicons name="pencil" size={18} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleDeleteTodo(item._id)}
              >
                <LinearGradient
                  colors={colors.gradients.danger}
                  style={homeStyles.actionButton}
                >
                  <Ionicons name="trash" size={18} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </LinearGradient>
    </View>
  );
}