import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, Dimensions, Animated, Text, useColorScheme } from "react-native";
import Svg, { Line } from "react-native-svg";
import { PanGestureHandler, PinchGestureHandler, State } from "react-native-gesture-handler";
import PersonCard from "../UI/PersonCard";
import { getThemeColors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { moderateScale, scale, verticalScale } from "../utils/responsive";
import { useT } from "../context/LanguageContext";

type Person = {
  id: string;
  main?: boolean;
  data: {
    fn: string;
    ln: string;
    gender: "M" | "F";
    age?: string;
    image?: string;
    relationshipCategory?: string;
  };
  rels: {
    father?: string;
    mother?: string;
    spouses: string[];
    children: string[];
  };
};

type TreeLine = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

type GenerationLabel = {
  level: number;
  y: number;
  label: string;
};

type FamilyTreeProps = {
  tree: Person[];
  selected: any;
  onSelect: (node: any) => void;
};

export default function FamilyTree({ tree = [] as Person[], selected, onSelect }: FamilyTreeProps) {
  const colors = getThemeColors(useColorScheme());
  const t = useT();
  const CARD_W = scale(170);
  const CARD_H = scale(64);
  const H_GAP = scale(28);
  const V_GAP = verticalScale(90);
  const PADDING = scale(120);
  const LABEL_OFFSET = moderateScale(14);
  const LINE_WIDTH = moderateScale(2);
  const [nodes, setNodes] = useState<any[]>([]);
  const [lines, setLines] = useState<TreeLine[]>([]);
  const [labels, setLabels] = useState<GenerationLabel[]>([]);
  const windowSize = Dimensions.get("window");
  const [containerSize, setContainerSize] = useState({
    width: windowSize.width,
    height: windowSize.height,
  });

  const panRef = useRef(null);
  const pinchRef = useRef(null);

  const baseScale = useRef(new Animated.Value(1)).current;
  const pinchScale = useRef(new Animated.Value(1)).current;
  const zoomScale = Animated.multiply(baseScale, pinchScale);
  const lastScale = useRef(1);

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const lastOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (tree && tree.length > 0) {
      calculateLayout(tree);
    }
  }, [tree]);

  const calculateLayout = (data: Person[]) => {
    const mainUser = data.find(p => p.main) || data[0];
    const nodesMap = new Map<string, any>(data.map(n => [n.id, { ...n, level: 0, x: 0, y: 0 }]));

    const setLevel = (id: string | undefined, level: number) => {
      if (!id) return;
      const node = nodesMap.get(id);
      if (node) node.level = level;
    };

    setLevel(mainUser.id, 0);

    setLevel(mainUser.rels.father, -1);
    setLevel(mainUser.rels.mother, -1);

    const father = mainUser.rels.father ? nodesMap.get(mainUser.rels.father) : null;
    const mother = mainUser.rels.mother ? nodesMap.get(mainUser.rels.mother) : null;

    if (father) {
      setLevel(father.rels.father, -2);
      setLevel(father.rels.mother, -2);
    }
    if (mother) {
      setLevel(mother.rels.father, -2);
      setLevel(mother.rels.mother, -2);
    }

    data.forEach(node => {
      if (node.data.relationshipCategory === "sibling") {
        setLevel(node.id, 0);
      }
      const sameFather = node.rels.father && node.rels.father === mainUser.rels.father;
      const sameMother = node.rels.mother && node.rels.mother === mainUser.rels.mother;
      if (node.id !== mainUser.id && (sameFather || sameMother)) {
        setLevel(node.id, 0);
      }
    });

    mainUser.rels.spouses.forEach(spouseId => setLevel(spouseId, 0));
    mainUser.rels.children.forEach(childId => setLevel(childId, 1));
    mainUser.rels.children.forEach(childId => {
      const child = nodesMap.get(childId);
      if (!child) return;
      child.rels.spouses.forEach((spouseId: string) => setLevel(spouseId, 1));
      child.rels.children.forEach((gcId: string) => setLevel(gcId, 2));
    });

    const levels: Record<number, any[]> = {};
    nodesMap.forEach(node => {
      if (!levels[node.level]) levels[node.level] = [];
      levels[node.level].push(node);
    });

    const sortedLevels = Object.keys(levels).map(Number).sort((a, b) => a - b);

    const calculatedNodes: any[] = [];
    const calculatedLines: TreeLine[] = [];
    const calculatedLabels: GenerationLabel[] = [];
    const levelRowIndex: Record<number, number> = {};

    sortedLevels.forEach((level, idx) => {
      levelRowIndex[level] = idx;
    });

    sortedLevels.forEach(level => {
      const levelNodes = levels[level];
      const rowIndex = levelRowIndex[level];
      const rowY = rowIndex * (CARD_H + V_GAP);

      const totalWidth = levelNodes.length * CARD_W + (levelNodes.length - 1) * H_GAP;
      let startX = -totalWidth / 2;

      levelNodes.forEach((node, index) => {
        node.x = startX + index * (CARD_W + H_GAP);
        node.y = rowY;
        calculatedNodes.push(node);
      });

      calculatedLabels.push({ level, y: rowY, label: levelLabel(t, level) });
    });

    const nodeById: Record<string, any> = {};
    calculatedNodes.forEach(n => (nodeById[n.id] = n));

    const processedCouples = new Set<string>();

    calculatedNodes.forEach(node => {
      node.rels.spouses.forEach((spouseId: string) => {
        const spouse = nodeById[spouseId];
        if (!spouse || spouse.level !== node.level) return;
        const key = [node.id, spouse.id].sort().join("|");
        if (processedCouples.has(`spouse-${key}`)) return;
        processedCouples.add(`spouse-${key}`);
        calculatedLines.push({
          x1: node.x + CARD_W,
          y1: node.y + CARD_H / 2,
          x2: spouse.x,
          y2: spouse.y + CARD_H / 2,
        });
      });

      const spouseId = node.rels.spouses[0];
      const spouse = spouseId ? nodeById[spouseId] : null;
      const coupleKey = spouse ? [node.id, spouse.id].sort().join("|") : node.id;

      if (!processedCouples.has(`child-${coupleKey}`)) {
        const childIds = new Set<string>();
        node.rels.children.forEach((id: string) => childIds.add(id));
        ;
        if (spouse) spouse.rels.children.forEach((id: string) => childIds.add(id));
        const children = Array.from(childIds)
          .map(id => nodeById[id])
          .filter(Boolean)
          .sort((a, b) => a.x - b.x);

        if (children.length > 0) {
          processedCouples.add(`child-${coupleKey}`);

          let parentX = node.x + CARD_W / 2;
          if (spouse) parentX = (node.x + CARD_W + spouse.x) / 2;
          const parentY = node.y + CARD_H / 2;
          const midY = parentY + V_GAP / 2;

          calculatedLines.push({ x1: parentX, y1: parentY, x2: parentX, y2: midY });

          const minX = children[0].x + CARD_W / 2;
          const maxX = children[children.length - 1].x + CARD_W / 2;
          const barStartX = Math.min(minX, parentX);
          const barEndX = Math.max(maxX, parentX);
          calculatedLines.push({ x1: barStartX, y1: midY, x2: barEndX, y2: midY });

          children.forEach(child => {
            calculatedLines.push({
              x1: child.x + CARD_W / 2,
              y1: midY,
              x2: child.x + CARD_W / 2,
              y2: child.y,
            });
          });
        }
      }
    });

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    calculatedNodes.forEach(node => {
      minX = Math.min(minX, node.x);
      maxX = Math.max(maxX, node.x + CARD_W);
      minY = Math.min(minY, node.y);
      maxY = Math.max(maxY, node.y + CARD_H);
    });

    const xShift = PADDING - minX;
    const yShift = PADDING - minY;

    calculatedNodes.forEach(node => {
      node.x += xShift;
      node.y += yShift;
    });
    calculatedLines.forEach(line => {
      line.x1 += xShift;
      line.x2 += xShift;
      line.y1 += yShift;
      line.y2 += yShift;
    });
    calculatedLabels.forEach(label => {
      label.y += yShift;
    });

    const finalWidth = Math.max(Dimensions.get("window").width, maxX - minX + PADDING * 2);
    const finalHeight = Math.max(Dimensions.get("window").height, maxY - minY + PADDING * 2);

    setContainerSize({ width: finalWidth, height: finalHeight });
    setNodes(calculatedNodes);
    setLines(calculatedLines);
    setLabels(calculatedLabels);
  };

  const onPanGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  );

  const onPanStateChange = (event: any) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      lastOffset.current.x += event.nativeEvent.translationX;
      lastOffset.current.y += event.nativeEvent.translationY;
      translateX.setOffset(lastOffset.current.x);
      translateY.setOffset(lastOffset.current.y);
      translateX.setValue(0);
      translateY.setValue(0);
    }
  };

  const onPinchGestureEvent = Animated.event([{ nativeEvent: { scale: pinchScale } }], {
    useNativeDriver: true,
  });

  const onPinchStateChange = (event: any) => {
    if (event.nativeEvent.oldState === State.ACTIVE) {
      lastScale.current *= event.nativeEvent.scale;
      lastScale.current = Math.max(0.6, Math.min(2.6, lastScale.current));
      baseScale.setValue(lastScale.current);
      pinchScale.setValue(1);
    }
  };

  return (
    <View style={styles(colors).viewport}>
      <PinchGestureHandler
        ref={pinchRef}
        onGestureEvent={onPinchGestureEvent}
        onHandlerStateChange={onPinchStateChange}
        simultaneousHandlers={panRef}
      >
        <Animated.View style={StyleSheet.absoluteFill}>
          <PanGestureHandler
            ref={panRef}
            onGestureEvent={onPanGestureEvent}
            onHandlerStateChange={onPanStateChange}
            simultaneousHandlers={pinchRef}
          >
            <Animated.View style={StyleSheet.absoluteFill}>
              <Animated.View
                style={{
                  width: containerSize.width,
                  height: containerSize.height,
                  transform: [{ translateX }, { translateY }, { scale: zoomScale }],
                }}
              >
                <Svg height={containerSize.height} width={containerSize.width} style={StyleSheet.absoluteFill}>
                  {lines.map((line, i) => (
                    <Line
                      key={i}
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                      stroke={colors.border}
                      strokeWidth={LINE_WIDTH}
                    />
                  ))}
                </Svg>

                {labels.map(label => (
                  <View
                    key={`label-${label.level}`}
                    style={[styles(colors).generationLabel, { top: label.y + LABEL_OFFSET }]}
                  >
                    <Text style={styles(colors).generationText}>{label.label}</Text>
                  </View>
                ))}

                {nodes.map(node => (
                  <PersonCard key={node.id} node={node} selected={selected?.id === node.id} onPress={onSelect} />
                ))}
              </Animated.View>
            </Animated.View>
          </PanGestureHandler>
        </Animated.View>
      </PinchGestureHandler>
    </View>
  );
}

const styles = (colors: ReturnType<typeof getThemeColors>) => StyleSheet.create({
  viewport: {
    flex: 1,
    backgroundColor: "transparent",
  },
  generationLabel: {
    position: "absolute",
    left: moderateScale(24),
    backgroundColor: colors.surface,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(6),
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  generationText: {
    fontSize: moderateScale(11),
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
});

const levelLabel = (t: ReturnType<typeof useT>, level: number) => {
  if (level <= -2) return t("tree_generation_grandparents");
  if (level === -1) return t("tree_generation_parents");
  if (level === 0) return t("tree_generation_you");
  if (level === 1) return t("tree_generation_children");
  if (level >= 2) return t("tree_generation_grandchildren");
  return t("tree_generation_label", { level });
};