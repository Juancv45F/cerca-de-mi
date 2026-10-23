import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import { MapPin } from 'lucide-react-native';
import { colors } from '@/constants/theme';

export function MapPreview({ compact = false }: { compact?: boolean }) {
  return (
    <View
      style={[styles.frame, { height: compact ? 270 : 410 }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Mapa ilustrativo de una zona de ejemplo. No es un mapa geográfico ni muestra tu ubicación."
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 500 420"
        preserveAspectRatio="xMidYMid slice"
        accessible={false}
      >
        <Rect width="500" height="420" fill="#EDEFE5" />
        <Path
          d="M-30 50L530 155M-20 205L520 300M130-20L45 460M335-20L250 460M515-20L430 460"
          stroke="#FFFDF6"
          strokeWidth="23"
        />
        <Path
          d="M-30 50L530 155M-20 205L520 300M130-20L45 460M335-20L250 460M515-20L430 460"
          stroke="#E1E4D8"
          strokeWidth="1"
        />
        <Path d="M-20 333L520 68" stroke="#FCFBF4" strokeWidth="35" />
        <Path d="M180 169Q200 131 238 147L287 164L268 252L195 237Q163 221 180 169" fill="#C8D9BC" />
        <Path d="M197 185Q231 160 256 191L237 226L204 211Z" fill="#B9CDAA" />
        <Circle cx="207" cy="181" r="9" fill="#AEC69E" />
        <Circle cx="250" cy="202" r="12" fill="#AEC69E" />
        <Rect
          x="149"
          y="56"
          width="97"
          height="56"
          rx="8"
          fill="#DFDFCE"
          transform="rotate(11 149 56)"
        />
        <Rect
          x="342"
          y="164"
          width="81"
          height="54"
          rx="7"
          fill="#E3DCCD"
          transform="rotate(10 342 164)"
        />
        <Rect
          x="112"
          y="304"
          width="91"
          height="64"
          rx="8"
          fill="#E5DFCF"
          transform="rotate(10 112 304)"
        />
        <Rect
          x="311"
          y="321"
          width="100"
          height="57"
          rx="8"
          fill="#DADFD2"
          transform="rotate(10 311 321)"
        />
        <SvgText x="217" y="206" fill="#68805A" fontSize="10" textAnchor="middle">
          EL PARQUE
        </SvgText>
        <SvgText x="377" y="284" fill="#9A9D8E" fontSize="9" transform="rotate(10 377 284)">
          AV. DEL BARRIO
        </SvgText>
        <SvgText x="150" y="356" fill="#9A9D8E" fontSize="9" transform="rotate(-26 150 356)">
          PASEO DEL SOL
        </SvgText>
        {[
          [162, 133, '#A67647', '1'],
          [350, 126, '#235C48', '2'],
          [306, 296, '#A96051', '3'],
        ].map(([x, y, color, number]) => (
          <G key={String(number)} transform={`translate(${x} ${y})`}>
            <Circle r="22" fill="#FFFFFFA0" />
            <Path d="M0 19C-4 12-14 4-14-5A14 14 0 0 1 14-5C14 4 4 12 0 19Z" fill={String(color)} />
            <SvgText y="0" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">
              {String(number)}
            </SvgText>
          </G>
        ))}
        <Circle cx="235" cy="278" r="27" fill="#235C4815" />
        <Circle cx="235" cy="278" r="16" fill="#235C4820" />
        <Circle cx="235" cy="278" r="7" fill="#235C48" stroke="#fff" strokeWidth="3" />
      </Svg>
      <View style={styles.caption}>
        <MapPin size={13} color={colors.primary} />
        <Text style={styles.captionText}>Tu barrio, por descubrir</Text>
      </View>
      <View style={styles.illustration}>
        <Text style={styles.note}>VISTA ILUSTRATIVA</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderRadius: 24, overflow: 'hidden', backgroundColor: '#EDEFE5', width: '100%' },
  caption: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    alignSelf: 'center',
    padding: 12,
    backgroundColor: '#FFFFFFEF',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
  },
  captionText: { fontSize: 12, fontWeight: '600', color: colors.primary },
  illustration: {
    position: 'absolute',
    bottom: 15,
    right: 17,
    backgroundColor: '#FFFFFFD9',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  note: { fontSize: 8, color: colors.muted, letterSpacing: 1.2, fontWeight: '700' },
});
