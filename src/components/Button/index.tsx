import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";

import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  title: string,
  onPress?: () => void
}

export function Button({title, activeOpacity = 0.8, ...props}: Props){
    return (
      <TouchableOpacity style={styles.container} activeOpacity={activeOpacity} {...props}>
        <Text style={styles.title}>
            {title}
        </Text>
      </TouchableOpacity>
    )
}

