import { View, Text } from "react-native";
import { ConnectorLine } from "./ConnectorLine";
import { moderateScale } from "../utils/responsive";

export function TreeNode({ member }: any) {
  return (
    <View style={{ alignItems: "center", marginVertical: moderateScale(16) }}>
      {/* Avatar */}
      <View
        style={{
          width: moderateScale(64),
          height: moderateScale(64),
          borderRadius: moderateScale(32),
          backgroundColor: "#10b981",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: moderateScale(6),
        }}
      >
        <Text style={{ color: "#fff", fontSize: moderateScale(20) }}>
          {member.name[0]}
        </Text>
      </View>

      <Text style={{ fontWeight: "600" }}>{member.name}</Text>
      <Text style={{ fontSize: moderateScale(12), color: "#6b7280" }}>
        {member.relation}
      </Text>

      {member.children && (
        <>
          <ConnectorLine />
          <View style={{ flexDirection: "row", marginTop: moderateScale(16) }}>
            {member.children.map((child: any) => (
              <TreeNode key={child.id} member={child} />
            ))}
          </View>
        </>
      )}
    </View>
  );
}
