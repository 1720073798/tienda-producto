import { StackScreenProps } from "@react-navigation/stack";

export type RootStackParamList = {
  Lista: undefined;              
  Detalle: { id: number };       
  Acercade: { id?: number };        
};

export type ScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;
