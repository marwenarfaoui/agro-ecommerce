import 'package:flutter/material.dart';

class AppLogo extends StatelessWidget {
  final double size;
  final bool compact;

  const AppLogo({
    Key? key,
    this.size = 40,
    this.compact = false,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final iconSize = size * 0.55;
    final titleStyle = TextStyle(
      fontSize: compact ? 16 : 20,
      fontWeight: FontWeight.w800,
      color: const Color(0xFF113026),
      letterSpacing: 0.3,
    );

    final subtitleStyle = TextStyle(
      fontSize: compact ? 10 : 12,
      fontWeight: FontWeight.w500,
      color: const Color(0xFF3A6352),
    );

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: size,
          height: size,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [Color(0xFF2E7D32), Color(0xFF81C784)],
            ),
            boxShadow: [
              BoxShadow(
                color: const Color(0xFF2E7D32).withOpacity(0.25),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Icon(
            Icons.eco_rounded,
            color: Colors.white,
            size: iconSize,
          ),
        ),
        const SizedBox(width: 10),
        if (compact)
          Text('AgroNest', style: titleStyle)
        else
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('AgroNest', style: titleStyle),
              Text('Fresh Market', style: subtitleStyle),
            ],
          ),
      ],
    );
  }
}


