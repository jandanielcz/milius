<?php

namespace App\Enum;

enum Priority: string
{
    case LOWER = 'lower';
    case NORMAL = 'normal';
    case HIGHER = 'higher';

}
