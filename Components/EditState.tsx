import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type EditStateProps = {
  editText: string;
  setEditText: React.Dispatch<React.SetStateAction<string>>;
  editingId: Id<"todos"> | null;
  setEditingId: React.Dispatch<React.SetStateAction<Id<"todos"> | null>>;
};
const EditState = ({
  editText,
  setEditText,
  editingId,
  setEditingId,
}: EditStateProps) => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);
  const updateTodo = useMutation(api.todos.updateTodo);

  const handleSaveTodo = async () => {
    if (editingId) {
      try {
        await updateTodo({ id: editingId, text: editText.trim() });
        setEditText("");
        setEditingId(null);
      } catch (error) {}
    }
  };
  const handleCancelTodo = () => {
    setEditText("");
    setEditingId(null);
  };
  return (
    <View style={homeStyles.editContainer}>
      <TextInput
        style={homeStyles.editInput}
        value={editText}
        onChangeText={setEditText}
        autoFocus
        multiline
        placeholder="Edit your todo..."
        placeholderTextColor={colors.textMuted}
      />
      <View style={homeStyles.editButton}>
        <TouchableOpacity onPress={handleSaveTodo} activeOpacity={0.8}>
          <LinearGradient
            colors={colors.gradients.success}
            style={homeStyles.editButton}
          >
            <Ionicons name="checkmark" size={16} color={"#fff"} />
            <Text style={homeStyles.editButtonText}>Save</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleCancelTodo} activeOpacity={0.8}>
          <LinearGradient
            colors={colors.gradients.danger}
            style={homeStyles.editButton}
          >
            <Ionicons name="close" size={16} color={"#fff"} />
            <Text style={homeStyles.editButtonText}>Cancel</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EditState;
